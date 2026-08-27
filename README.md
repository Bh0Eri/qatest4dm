# 🧪 Testes Cypress — ShopSwift

Este diretório contém os **testes automatizados do ShopSwift**, desenvolvidos utilizando o **Cypress**.

Os testes têm como objetivo verificar se as principais funcionalidades da aplicação estão funcionando corretamente e ajudar a identificar possíveis erros durante o desenvolvimento.

## 🛠️ Tecnologias

* [Cypress](https://www.cypress.io/)
* JavaScript
* React Native / Expo

## 📂 Estrutura

```text
cypress/
├── e2e/
│   └── shopswift.cy.js
│
├── fixtures/
│
├── support/
│
└── README.md
```

## 🧪 Testes

Os testes podem verificar funcionalidades como:

* Abertura da aplicação
* Navegação entre telas
* Exibição de produtos
* Pesquisa de produtos
* Interação com botões
* Adição de produtos ao carrinho
* Remoção de produtos do carrinho
* Navegação para diferentes páginas/telas
* Validação de elementos da interface

## 🚀 Instalação

Caso o Cypress ainda não esteja instalado no projeto:

```bash
npm install cypress --save-dev
```

## ▶️ Executando os testes

Para abrir a interface do Cypress:

```bash
npx cypress open
```

Para executar os testes diretamente pelo terminal:

```bash
npx cypress run
```

## 🖥️ Executando um teste específico

Para executar um arquivo específico:

```bash
npx cypress run --spec "cypress/e2e/shopswift.cy.js"
```

## 📝 Exemplo de teste

```javascript
describe("ShopSwift", () => {
  it("deve acessar a página inicial", () => {
    cy.visit("/");

    cy.contains("ShopSwift").should("be.visible");
  });
});
```

## 📌 Organização dos testes

Cada teste deve possuir uma responsabilidade clara e validar uma funcionalidade específica.

Exemplo:

```text
describe("Carrinho de compras")
│
├── deve adicionar um produto ao carrinho
├── deve exibir o produto no carrinho
├── deve alterar a quantidade
└── deve remover o produto
```

## ⚠️ Observação

Os testes devem ser atualizados conforme novas funcionalidades forem adicionadas ao ShopSwift.

O objetivo é manter uma suíte de testes que ajude a garantir a qualidade e o funcionamento correto da aplicação durante o desenvolvimento.

---

**ShopSwift** 🛍️
*Testando hoje para não quebrar amanhã.*
