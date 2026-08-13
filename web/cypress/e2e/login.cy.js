describe('login', () => {
  it('login invalido', () => {
    cy.visit('localhost:3000')
    cy.get('#email').type('email@gmail.com');
    cy.get('#password').type('password');
    cy.contains('button','Entrar').click();
    cy.contains('Acesso negado! Tente novamente.').click();
  })
  it('login em branco', () => {
    cy.visit('localhost:3000')
    cy.contains('button','Entrar').click();
    cy.contains('Você precisa de uma senha para entrar! 🔒').click();
    cy.contains('Ei, não esqueça de digitar seu email!').click();
  })
  it('login Senha errada', () => {
    cy.visit('localhost:3000')
    cy.get('#email').type('4DM@gmail.com');
    cy.get('#password').type('4DsM');
    cy.contains('button','Entrar').click();
    cy.contains('Acesso negado! Tente novamente.').click();

  })
  it('login Senha errada', () => {
    cy.visit('localhost:3000')
    cy.get('#email').type('4DM@gmail.com');
    cy.get('#password').type('4DsM');
    cy.contains('button','Entrar').click();
  })
})