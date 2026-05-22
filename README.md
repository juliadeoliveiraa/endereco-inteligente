# Endereço Inteligente

Sistema de cadastro de endereço desenvolvido utilizando **HTML, CSS e JavaScript**, aplicando conceitos de validação de formulário, manipulação do DOM e organização de fluxo utilizando metodologia **SCRUM + GitHub Projects**.

---

# Objetivo do Projeto

O projeto foi criado como atividade prática com foco em:

- Criação de uma feature branch a partir de uma issue
- Organização de tarefas utilizando GitHub Projects
- Implementação de formulário com validações
- Uso de Regex para validações específicas
- Aplicação de boas práticas com Git e GitHub

---

# Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript
- Git
- GitHub
- GitHub Projects (SCRUM)

---

# Funcionalidades

## Cadastro de Endereço

O sistema possui um formulário moderno para cadastro de endereço contendo:

- CEP
- Logradouro
- Número
- UF
- Complemento

---

# Validações Implementadas

## CEP

- Campo obrigatório
- Máscara automática:

```text
12345678 → 12345-678
```

- Validação utilizando Regex com grupos de captura

---

## Logradouro

- Campo obrigatório
- Mínimo de 5 caracteres

---

## Número

- Campo obrigatório
- Aceita apenas números

---

## UF

- Campo obrigatório
- Aceita apenas 2 letras maiúsculas
- Conversão automática para maiúsculo durante digitação

---

# Regras de Funcionamento

- Utilização de:

```javascript
addEventListener("submit", ...)
```

- Uso de:

```javascript
preventDefault()
```

- Exibição de alerts para erros de validação
- Exibição de mensagem de sucesso ao cadastrar endereço válido

---

# Conceitos Aplicados

- Manipulação do DOM
- Eventos JavaScript
- Regex
- Máscara de input
- Validação de formulários
- Organização SCRUM
- Fluxo Git Flow
- Pull Request e versionamento

---

# Fluxo Utilizado no GitHub

- Criação de Issue
- Movimentação no GitHub Projects
- Criação de Feature Branch
- Commits semânticos
- Pull Request vinculado à Issue

---


# Critérios Atendidos

✅ CEP formatado automaticamente  
✅ UF convertida automaticamente para maiúsculo  
✅ Campos obrigatórios validados  
✅ Regex aplicado nos campos solicitados  
✅ Alertas de erro implementados  
✅ Mensagem de sucesso implementada  
✅ Feature branch utilizada  
✅ Pull Request criado e vinculado à issue  

---

Projeto desenvolvido para fins acadêmicos e prática de versionamento com GitHub + SCRUM.
