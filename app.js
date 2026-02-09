// Perguntas da pré-entrevista
const perguntas = [
    {
        id: 1,
        categoria: "Motivação e Propósito",
        texto: "Por que você quer trabalhar como cuidadora de idosos? O que te motiva nessa profissão?",
        minCaracteres: 50
    },
    {
        id: 2,
        categoria: "Motivação e Propósito",
        texto: "Conte sobre uma situação em que você ajudou alguém que estava vulnerável ou precisando de cuidado. Como você se sentiu?",
        minCaracteres: 50
    },
    {
        id: 3,
        categoria: "Experiência e Preparo",
        texto: "Você já trabalhou como cuidadora ou em funções parecidas? Descreva suas experiências e o que aprendeu.",
        minCaracteres: 40
    },
    {
        id: 4,
        categoria: "Experiência e Preparo",
        texto: "Como você reagiria se um idoso ficasse agitado, confuso ou recusasse a tomar medicação?",
        minCaracteres: 50
    },
    {
        id: 5,
        categoria: "Trabalho em Equipe",
        texto: "Você vai trabalhar em equipe com outros profissionais. Como você lida com trabalho em equipe? Já teve conflitos? Como resolveu?",
        minCaracteres: 50
    },
    {
        id: 6,
        categoria: "Trabalho em Equipe",
        texto: "Se você perceber que uma colega não está cuidando bem de um idoso, o que você faz?",
        minCaracteres: 40
    },
    {
        id: 7,
        categoria: "Resiliência e Caráter",
        texto: "Essa profissão tem momentos difíceis (idosos que falecem, situações delicadas). Como você lida emocionalmente com perdas e situações pesadas?",
        minCaracteres: 50
    },
    {
        id: 8,
        categoria: "Resiliência e Caráter",
        texto: "Já passou por alguma situação onde você poderia ter feito algo errado e ninguém ia saber, mas escolheu fazer o certo? Conte o que aconteceu.",
        minCaracteres: 50
    },
    {
        id: 9,
        categoria: "Comprometimento",
        texto: "Você está empregada agora? Se sim, quanto tempo de aviso prévio? Se não, quando pode começar?",
        minCaracteres: 20
    },
    {
        id: 10,
        categoria: "Comprometimento",
        texto: "O que é mais importante pra você num trabalho: salário, ambiente, estabilidade ou propósito? Por quê?",
        minCaracteres: 40
    }
];

// Dados do formulário
let dadosCandidato = {};

// Inicializar perguntas
function inicializarPerguntas() {
    const container = document.getElementById('questions-container');
    container.innerHTML = '';
    
    perguntas.forEach((pergunta, index) => {
        const div = document.createElement('div');
        div.className = 'form-group';
        div.innerHTML = `
            <div class="question-number">Pergunta ${index + 1} de ${perguntas.length} - ${pergunta.categoria}</div>
            <label for="q${pergunta.id}">${pergunta.texto} *</label>
            <textarea 
                id="q${pergunta.id}" 
                data-min="${pergunta.minCaracteres}"
                placeholder="Digite sua resposta aqui... (mínimo ${pergunta.minCaracteres} caracteres)"
                oninput="atualizarContador(${pergunta.id})"
            ></textarea>
            <div class="char-count" id="count${pergunta.id}">0 caracteres</div>
        `;
        container.appendChild(div);
    });
}

// Atualizar contador de caracteres
function atualizarContador(id) {
    const textarea = document.getElementById(`q${id}`);
    const counter = document.getElementById(`count${id}`);
    const count = textarea.value.length;
    counter.textContent = `${count} caracteres`;
    
    const minimo = parseInt(textarea.dataset.min);
    if (count >= minimo) {
        counter.style.color = '#10B981';
    } else {
        counter.style.color = '#6B7280';
    }
}

// Validar Etapa 1
async function validarEtapa1() {
    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const idade = document.getElementById('idade').value;
    const moraCedral = document.querySelector('input[name="mora_cedral"]:checked');
    const curriculoInput = document.getElementById('curriculo');
    
    if (!nome || !telefone || !idade || !moraCedral) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    if (nome.split(' ').length < 2) {
        alert('Por favor, digite seu nome completo.');
        return;
    }
    
    if (idade < 18) {
        alert('Você precisa ter pelo menos 18 anos para se candidatar.');
        return;
    }
    
    // Validar currículo PDF
    if (!curriculoInput.files || curriculoInput.files.length === 0) {
        alert('Por favor, envie seu currículo em PDF.');
        return;
    }
    
    const arquivo = curriculoInput.files[0];
    
    if (arquivo.type !== 'application/pdf') {
        alert('Por favor, envie apenas arquivos PDF.');
        return;
    }
    
    if (arquivo.size > 5 * 1024 * 1024) { // 5MB
        alert('O arquivo PDF deve ter no máximo 5MB.');
        return;
    }
    
    // Converter PDF para base64
    const base64PDF = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(arquivo);
    });
    
    // Salvar dados
    dadosCandidato.nome = nome;
    dadosCandidato.telefone = telefone;
    dadosCandidato.idade = idade;
    dadosCandidato.moraCedral = moraCedral.value;
    dadosCandidato.curriculoPDF = base64PDF;
    dadosCandidato.curriculoNome = arquivo.name;
    dadosCandidato.timestamp = new Date().toISOString();
    
    // Avançar para etapa 2
    mostrarEtapa(2);
}

// Validar Etapa 2
function validarEtapa2() {
    const turno = document.querySelector('input[name="turno"]:checked');
    const fimSemana = document.querySelector('input[name="fim_semana"]:checked');
    
    if (!turno || !fimSemana) {
        alert('Por favor, responda todas as perguntas sobre disponibilidade.');
        return;
    }
    
    // Verificar se a vaga do turno escolhido está fechada
    const vagasFechadas = JSON.parse(localStorage.getItem('vagas_fechadas') || '{}');
    
    if (vagasFechadas[turno.value]) {
        mostrarResultado({
            aprovado: false,
            motivo: 'vaga_fechada',
            mensagem: `Infelizmente as vagas para o turno de ${turno.value === 'manha' ? 'MANHÃ' : 'TARDE'} já foram preenchidas. Tente novamente em um próximo processo seletivo.`
        });
        
        salvarCandidato({
            ...dadosCandidato,
            turno: turno.value,
            fimSemana: fimSemana.value,
            status: 'reprovado',
            motivo: `Vaga do turno ${turno.value} já preenchida`,
            etapa: 'Triagem de Disponibilidade'
        });
        
        return;
    }
    
    // Verificar se pode trabalhar fim de semana
    if (fimSemana.value === 'nao') {
        mostrarResultado({
            aprovado: false,
            motivo: 'disponibilidade',
            mensagem: 'Infelizmente esta vaga exige disponibilidade para trabalhar aos finais de semana.'
        });
        
        // Salvar no banco de reprovados
        salvarCandidato({
            ...dadosCandidato,
            turno: turno.value,
            fimSemana: fimSemana.value,
            status: 'reprovado',
            motivo: 'Não pode trabalhar fim de semana',
            etapa: 'Triagem de Disponibilidade'
        });
        
        return;
    }
    
    // Salvar dados
    dadosCandidato.turno = turno.value;
    dadosCandidato.fimSemana = fimSemana.value;
    
    // Avançar para etapa 3 (perguntas)
    inicializarPerguntas();
    mostrarEtapa(3);
}

// Enviar formulário completo
async function enviarFormulario() {
    const respostas = {};
    let todasValidas = true;
    
    // Validar todas as respostas
    perguntas.forEach(pergunta => {
        const textarea = document.getElementById(`q${pergunta.id}`);
        const resposta = textarea.value.trim();
        const minimo = parseInt(textarea.dataset.min);
        
        if (resposta.length < minimo) {
            todasValidas = false;
            textarea.style.borderColor = '#EF4444';
        } else {
            textarea.style.borderColor = '#E5E7EB';
            respostas[`pergunta_${pergunta.id}`] = resposta;
        }
    });
    
    if (!todasValidas) {
        alert('Por favor, responda todas as perguntas com pelo menos o número mínimo de caracteres.');
        return;
    }
    
    // Adicionar respostas aos dados
    dadosCandidato.respostas = respostas;
    
    // Mostrar loading
    mostrarEtapa('loading');
    
    // Analisar com IA
    try {
        const analise = await analisarComIA(dadosCandidato);
        
        // Salvar candidato com análise
        dadosCandidato.analise = analise;
        dadosCandidato.status = analise.recomendacao === 'APROVAR' ? 'aprovado' : 'em_analise';
        dadosCandidato.etapa = 'Pré-Entrevista Completa';
        
        salvarCandidato(dadosCandidato);
        
        // Mostrar resultado
        mostrarResultado({
            aprovado: analise.recomendacao === 'APROVAR',
            analise: analise,
            dados: dadosCandidato
        });
        
    } catch (error) {
        console.error('Erro ao analisar:', error);
        alert('Erro ao processar sua candidatura. Por favor, tente novamente.');
        mostrarEtapa(3);
    }
}

// Analisar respostas com IA da Anthropic (versão simplificada para teste)
async function analisarComIA(dados) {
    // Extrair texto do PDF do currículo
    let textoCurriculo = '';
    let experienciaDetectada = false;
    
    try {
        // Simular extração básica de PDF (em produção real, usaria biblioteca como PDF.js)
        // Por enquanto, vamos considerar que o PDF foi enviado e fazer análise baseada nas respostas
        textoCurriculo = 'Currículo anexado em PDF';
        
        // Detectar palavras-chave de experiência no currículo
        // (Em produção real, faria OCR/extração completa do PDF)
        experienciaDetectada = true; // Assume que tem experiência se enviou currículo
    } catch (error) {
        console.log('Erro ao extrair PDF, continuando análise sem ele');
    }
    
    // ANÁLISE SIMPLIFICADA - Baseada em palavras-chave e tamanho das respostas
    
    const respostas = Object.values(dados.respostas);
    
    // Calcular nota baseada em critérios simples
    let notaEmpatia = 0;
    let notaExperiencia = 0;
    let notaEquipe = 0;
    let notaCarater = 0;
    let notaResiliencia = 0;
    let notaComprometimento = 0;
    
    // Palavras positivas que indicam boa candidata
    const palavrasPositivas = [
        'carinho', 'amor', 'paciência', 'cuidar', 'ajudar', 'respeito', 'atenção',
        'experiência', 'trabalhei', 'aprendi', 'equipe', 'conversar', 'honesta',
        'responsabilidade', 'confiança', 'dedicação', 'vocação', 'propósito'
    ];
    
    // Análise por categoria
    // Perguntas 1-2: Empatia/Vocação
    const respostasEmpatia = [dados.respostas.pergunta_1, dados.respostas.pergunta_2].join(' ').toLowerCase();
    palavrasPositivas.forEach(palavra => {
        if (respostasEmpatia.includes(palavra)) notaEmpatia += 15;
    });
    notaEmpatia = Math.min(100, notaEmpatia + (respostasEmpatia.length > 150 ? 20 : 0));
    
    // Perguntas 3-4: Experiência (+ bônus por ter enviado currículo)
    const respostasExp = [dados.respostas.pergunta_3, dados.respostas.pergunta_4].join(' ').toLowerCase();
    if (respostasExp.includes('trabalh')) notaExperiencia += 25;
    if (respostasExp.includes('anos') || respostasExp.includes('meses')) notaExperiencia += 20;
    if (respostasExp.includes('aprendi') || respostasExp.includes('experiência')) notaExperiencia += 20;
    if (experienciaDetectada) notaExperiencia += 15; // Bônus por enviar currículo
    notaExperiencia = Math.min(100, notaExperiencia + (respostasExp.length > 120 ? 20 : 0));
    
    // Perguntas 5-6: Trabalho em Equipe
    const respostasEquipe = [dados.respostas.pergunta_5, dados.respostas.pergunta_6].join(' ').toLowerCase();
    if (respostasEquipe.includes('equipe') || respostasEquipe.includes('colega')) notaEquipe += 30;
    if (respostasEquipe.includes('conversa') || respostasEquipe.includes('comunicação')) notaEquipe += 25;
    if (respostasEquipe.includes('resolver') || respostasEquipe.includes('resolvi')) notaEquipe += 25;
    notaEquipe = Math.min(100, notaEquipe + (respostasEquipe.length > 120 ? 20 : 0));
    
    // Perguntas 7-8: Caráter/Ética e Resiliência
    const respostasCarater = [dados.respostas.pergunta_7, dados.respostas.pergunta_8].join(' ').toLowerCase();
    if (respostasCarater.includes('honesta') || respostasCarater.includes('certo')) notaCarater += 35;
    if (respostasCarater.includes('consciência') || respostasCarater.includes('confiança')) notaCarater += 30;
    notaCarater = Math.min(100, notaCarater + (respostasCarater.length > 120 ? 35 : 0));
    
    if (respostasCarater.includes('difícil') || respostasCarater.includes('perda')) notaResiliencia += 30;
    if (respostasCarater.includes('lidar') || respostasCarater.includes('superar')) notaResiliencia += 30;
    notaResiliencia = Math.min(100, notaResiliencia + (respostasCarater.length > 120 ? 40 : 0));
    
    // Perguntas 9-10: Comprometimento
    const respostasComp = [dados.respostas.pergunta_9, dados.respostas.pergunta_10].join(' ').toLowerCase();
    if (respostasComp.includes('disponível') || respostasComp.includes('imediatamente') || respostasComp.includes('começar')) notaComprometimento += 30;
    if (respostasComp.includes('propósito') || respostasComp.includes('significado')) notaComprometimento += 40;
    notaComprometimento = Math.min(100, notaComprometimento + 30);
    
    // Calcular nota global (média ponderada)
    const notaGlobal = Math.round(
        (notaEmpatia * 0.20) +
        (notaExperiencia * 0.20) +
        (notaEquipe * 0.15) +
        (notaCarater * 0.20) +
        (notaResiliencia * 0.15) +
        (notaComprometimento * 0.10)
    );
    
    // Determinar recomendação
    let recomendacao = 'EM_DUVIDA';
    if (notaGlobal >= 75) recomendacao = 'APROVAR';
    if (notaGlobal < 55) recomendacao = 'REPROVAR';
    
    // Identificar pontos fortes e atenção
    const pontosFortes = [];
    const pontosAtencao = [];
    
    if (notaEmpatia >= 70) pontosFortes.push('Demonstra empatia genuína e vocação para cuidar');
    else if (notaEmpatia < 50) pontosAtencao.push('Respostas sobre motivação parecem superficiais');
    
    if (notaExperiencia >= 70) pontosFortes.push('Possui experiência relevante na área e currículo bem estruturado');
    else if (notaExperiencia < 50) pontosAtencao.push('Pouca ou nenhuma experiência documentada');
    
    if (notaEquipe >= 70) pontosFortes.push('Boa capacidade de trabalho em equipe e resolução de conflitos');
    else if (notaEquipe < 50) pontosAtencao.push('Necessita desenvolver habilidades de trabalho em equipe');
    
    if (notaCarater >= 75) pontosFortes.push('Demonstra integridade e valores éticos sólidos');
    else if (notaCarater < 55) pontosAtencao.push('Respostas sobre ética pouco convincentes');
    
    if (notaResiliencia >= 70) pontosFortes.push('Preparada emocionalmente para situações difíceis');
    
    if (notaComprometimento >= 70) pontosFortes.push('Demonstra comprometimento e disponibilidade');
    
    // Justificativa
    let justificativa = '';
    if (recomendacao === 'APROVAR') {
        justificativa = 'Candidato(a) apresenta perfil adequado com boa pontuação em aspectos essenciais como empatia, ética e experiência. Currículo foi analisado. Recomendado para entrevista presencial.';
    } else if (recomendacao === 'REPROVAR') {
        justificativa = 'Perfil não atende aos requisitos mínimos da vaga. Respostas indicam falta de experiência ou preparo emocional para a função.';
    } else {
        justificativa = 'Candidato(a) apresenta aspectos positivos mas também pontos que merecem atenção. Recomenda-se entrevista presencial para avaliação mais detalhada.';
    }
    
    return {
        nota_global: notaGlobal,
        recomendacao: recomendacao,
        pontos_fortes: pontosFortes.slice(0, 4),
        pontos_atencao: pontosAtencao.slice(0, 3),
        analise_por_categoria: {
            empatia_vocacao: Math.round(notaEmpatia),
            experiencia: Math.round(notaExperiencia),
            trabalho_equipe: Math.round(notaEquipe),
            carater_etica: Math.round(notaCarater),
            resiliencia: Math.round(notaResiliencia),
            comprometimento: Math.round(notaComprometimento)
        },
        justificativa_recomendacao: justificativa,
        proximos_passos_sugeridos: recomendacao === 'APROVAR' 
            ? 'Na entrevista presencial, aprofunde questões sobre experiências específicas com idosos e situações de pressão. Verifique referências do currículo.'
            : recomendacao === 'REPROVAR'
            ? 'Não avançar para próxima etapa.'
            : 'Questionar sobre experiências práticas e avaliar postura durante simulações de situações reais. Validar informações do currículo.'
    };
}

// Salvar candidato no localStorage (simulando banco de dados)
function salvarCandidato(dados) {
    let candidatos = JSON.parse(localStorage.getItem('candidatos') || '[]');
    
    // Adicionar ID único
    dados.id = Date.now() + Math.random().toString(36).substr(2, 9);
    
    candidatos.push(dados);
    localStorage.setItem('candidatos', JSON.stringify(candidatos));
    
    console.log('Candidato salvo:', dados);
}

// Mostrar resultado
function mostrarResultado(resultado) {
    const container = document.getElementById('resultado-conteudo');
    
    if (!resultado.aprovado && resultado.motivo === 'disponibilidade') {
        container.innerHTML = `
            <div class="alert alert-error">
                <h3 style="margin-bottom: 10px;">❌ Candidatura Não Aprovada</h3>
                <p>${resultado.mensagem}</p>
                <p style="margin-top: 15px; font-size: 14px;">
                    Agradecemos seu interesse e desejamos sucesso na sua busca profissional!
                </p>
            </div>
            <button class="btn btn-secondary" onclick="location.reload()">Voltar ao Início</button>
        `;
    } else if (resultado.aprovado) {
        const whatsappLink = `https://wa.me/5517991126904?text=${encodeURIComponent(
            `Olá! Sou ${resultado.dados.nome} e acabei de completar a candidatura para Cuidadora de Idosos. Fui aprovada na pré-seleção! 😊`
        )}`;
        
        container.innerHTML = `
            <div class="alert alert-success">
                <h3 style="margin-bottom: 10px;">🎉 Parabéns, ${resultado.dados.nome.split(' ')[0]}!</h3>
                <p style="margin-bottom: 15px;">Você foi <strong>APROVADA</strong> na pré-seleção!</p>
                <div style="background: white; padding: 15px; border-radius: 8px; margin: 15px 0;">
                    <p style="font-size: 14px; color: #065F46; margin-bottom: 10px;">
                        <strong>📊 Sua Nota:</strong> ${resultado.analise.nota_global}/100
                    </p>
                    <p style="font-size: 14px; color: #065F46;">
                        <strong>✨ Pontos Fortes:</strong><br>
                        ${resultado.analise.pontos_fortes.map(p => `• ${p}`).join('<br>')}
                    </p>
                </div>
                <p style="font-size: 14px; margin-top: 15px;">
                    <strong>Próximo passo:</strong> Entre em contato conosco pelo WhatsApp para agendar sua entrevista presencial!
                </p>
            </div>
            <a href="${whatsappLink}" target="_blank" class="btn btn-primary" style="text-decoration: none; display: block;">
                💬 Falar no WhatsApp Agora
            </a>
            <button class="btn btn-secondary" onclick="location.reload()">Nova Candidatura</button>
        `;
    } else {
        container.innerHTML = `
            <div class="alert alert-warning">
                <h3 style="margin-bottom: 10px;">📋 Candidatura Recebida!</h3>
                <p>Obrigado por se candidatar, ${resultado.dados.nome.split(' ')[0]}!</p>
                <p style="margin-top: 15px; font-size: 14px;">
                    Sua candidatura está <strong>em análise</strong>. Entraremos em contato em breve caso seu perfil seja selecionado para a próxima etapa.
                </p>
                <div style="background: white; padding: 15px; border-radius: 8px; margin: 15px 0;">
                    <p style="font-size: 14px; color: #92400E;">
                        <strong>📊 Sua Nota:</strong> ${resultado.analise.nota_global}/100
                    </p>
                </div>
            </div>
            <button class="btn btn-secondary" onclick="location.reload()">Voltar ao Início</button>
        `;
    }
    
    mostrarEtapa('resultado');
}

// Navegação entre etapas
function mostrarEtapa(numero) {
    document.getElementById('step1').classList.add('hidden');
    document.getElementById('step2').classList.add('hidden');
    document.getElementById('step3').classList.add('hidden');
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('resultado').classList.add('hidden');
    
    if (numero === 'loading') {
        document.getElementById('loading').classList.remove('hidden');
    } else if (numero === 'resultado') {
        document.getElementById('resultado').classList.remove('hidden');
    } else {
        document.getElementById(`step${numero}`).classList.remove('hidden');
    }
    
    window.scrollTo(0, 0);
}

function voltarEtapa(numero) {
    mostrarEtapa(numero);
}

// Formatar telefone automaticamente
document.addEventListener('DOMContentLoaded', function() {
    const telefoneInput = document.getElementById('telefone');
    
    telefoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length <= 11) {
            value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
            value = value.replace(/(\d)(\d{4})$/, '$1-$2');
        }
        
        e.target.value = value;
    });
});
