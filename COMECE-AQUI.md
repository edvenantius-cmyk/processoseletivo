# 🚀 GUIA RÁPIDO - COMECE AQUI!

## ✅ O QUE VOCÊ RECEBEU

Um sistema COMPLETO de recrutamento automatizado com:

1. **Formulário para Candidatos** (index.html)
   - Coleta dados básicos
   - Filtra automaticamente quem não tem disponibilidade
   - Faz 10 perguntas de pré-entrevista
   - Analisa com IA em tempo real

2. **Painel Administrativo** (admin.html)
   - Veja todos os candidatos
   - Análise completa da IA
   - Filtre por status, turno, nome
   - Exporte para Excel
   - Link direto para WhatsApp dos aprovados

---

## 📱 PASSO 1: HOSPEDAR O APLICATIVO

Você precisa colocar os arquivos em um servidor web. Opções:

### OPÇÃO A: Netlify (RECOMENDADO - Grátis e Fácil)
1. Acesse: https://www.netlify.com
2. Faça login/cadastro
3. Arraste a pasta `cuidadora-app` para o site
4. Pronto! Você terá um link tipo: `seu-app.netlify.app`

### OPÇÃO B: Vercel (Grátis)
1. Acesse: https://vercel.com
2. Faça login/cadastro
3. Importe o projeto
4. Deploy automático

### OPÇÃO C: Seu próprio servidor
Se você já tem hospedagem web, apenas faça upload dos arquivos.

---

## 🎯 PASSO 2: TESTAR

1. **Abra o link do seu app** (ex: seu-app.netlify.app)
2. **Preencha o formulário** como se fosse candidata
3. **Veja o resultado** da análise de IA
4. **Acesse o painel admin** (adicione `/admin.html` no final do link)
5. **Veja os dados salvos**

---

## 📢 PASSO 3: DIVULGAR A VAGA

Agora você tem um LINK para compartilhar nos grupos de WhatsApp e Facebook!

**Mensagem sugerida:**
```
🏥 VAGA: CUIDADORA DE IDOSOS
📍 Cedral/SP - Instituição com 44 idosos

✅ Turno Manhã OU Tarde
✅ Trabalho aos finais de semana (sáb OU dom)

💰 Faça sua candidatura online:
[SEU-LINK-AQUI]

Processo 100% digital e rápido!
```

---

## ⚙️ PASSO 4: ACOMPANHAR CANDIDATOS

1. Abra o painel admin: `seu-link/admin.html`
2. Veja em tempo real os candidatos
3. Clique em "Ver" para análise completa da IA
4. Aprovados tem botão direto para WhatsApp
5. Exporte dados em Excel quando quiser

---

## 🔄 FLUXO COMPLETO

```
CANDIDATA                                  VOCÊ (GESTOR)
    │                                           │
    ├─> Acessa link da vaga                     │
    ├─> Preenche dados básicos                  │
    ├─> Informa disponibilidade                 │
    │   └─> Não pode fim de semana?             │
    │       └─> ❌ Reprovado automaticamente     │
    ├─> Responde 10 perguntas                   │
    ├─> IA analisa tudo em 10s                  │
    ├─> Recebe feedback na hora                 │
    │   └─> Aprovada?                           │
    │       └─> ✅ Link para seu WhatsApp       │
    │                                           │
    │                                  ┌────────┴────────┐
    │                                  │ Painel Admin    │
    │                                  │ - Ver todos     │
    │                                  │ - Filtrar       │
    │                                  │ - Análise IA    │
    │                                  │ - Exportar      │
    │                                  └─────────────────┘
```

---

## 🎨 PERSONALIZAÇÕES FUTURAS

Se quiser mudar algo depois:

- **Cores**: Edite o CSS no `index.html` e `admin.html`
- **Perguntas**: Edite o array `perguntas` no `app.js`
- **Textos**: Procure o texto no HTML e altere
- **WhatsApp**: Já está configurado (+55 17 99112-6904)

---

## ❓ DÚVIDAS FREQUENTES

**P: Os dados ficam salvos?**
R: Sim, no navegador (localStorage). Não vai perder.

**P: Posso acessar de qualquer lugar?**
R: Sim! É um link que funciona em qualquer dispositivo.

**P: A IA custa dinheiro?**
R: Usa a API da Anthropic. Tem custo mínimo por análise (~R$0,05).

**P: E se cair a internet?**
R: O app funciona offline, mas a análise de IA precisa de internet.

**P: Posso mudar as perguntas?**
R: Sim! Edite o arquivo `app.js` (array `perguntas`).

---

## 🆘 PRECISA DE AJUDA?

1. Leia o README.md completo
2. Teste com dados fictícios primeiro
3. Entre em contato se travar em algo

---

## 🎉 PRÓXIMOS PASSOS

1. ✅ Hospedar (Netlify/Vercel)
2. ✅ Testar você mesmo
3. ✅ Criar arte com o link
4. ✅ Divulgar nos grupos
5. ✅ Acompanhar candidatos no painel

**BOA SORTE NO RECRUTAMENTO! 🚀**
