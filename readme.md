# 🧪 Teste de Automação - QA APPRBS

Este repositório contém testes automatizados desenvolvidos com **Cypress** para validação funcional das páginas:

- https://qualidade.apprbs.com.br/site  
- https://qualidade.apprbs.com.br/certificacao  

O objetivo é validar comportamentos críticos, identificar inconsistências funcionais e apontar possíveis melhorias de usabilidade.

---

## 🛠 Tecnologias utilizadas

- Cypress
- Node.js
- JavaScript

---

## 📌 Cenários automatizados

### Página /site

- ✅ Validação de redirecionamento do botão "Inscreva-se"
- ❌ Verificação de que Atendimento e WhatsApp redirecionam para URLs distintas (bug identificado)
- ❌ Validação de restrição de caracteres no campo telefone
- ❌ Validação de limite máximo de dígitos no campo telefone

---

### Página /certificacao

- ❌ Verificação de funcionalidade do botão "Saiba mais" (elemento visual sem ação)
- ❌ Validação de avanço correto entre etapas do formulário
- ❌ Validação do campo telefone (caracteres inválidos e excesso de dígitos)
- ⚠ Verificação de múltiplos botões "Quero me certificar" com comportamentos inconsistentes

---

## 🐞 Bugs identificados

Durante a automação foram encontrados os seguintes problemas:

1. Botões visuais sem ação (ex: "Saiba mais")
2. Atendimento e WhatsApp redirecionando para a mesma URL
3. Campo telefone permitindo inserção excessiva de dígitos
4. Inconsistência entre múltiplos botões com o mesmo texto
5. Validações dependentes de scripts JS não tratados (erros não capturados)

---

## ▶ Como executar o projeto

### 1️⃣ Instalar dependências

```bash
npm install
npm run cypress:open
npm run cypress:run