Cypress.on('uncaught:exception', (err, runnable) => {
    return false
})

describe('Testes Site - Qualidade APPRBS', () => {

    beforeEach(() => {
        cy.visit('https://qualidade.apprbs.com.br/certificacao')
    })


    it('Botão "Saiba mais" deveria possuir link de redirecionamento', () => {

        cy.contains('Saiba mais')
            .should('have.attr', 'href')

    })

    it('Campo telefone não deve aceitar letras', () => {
        cy.get('input[name="pessoa.telefonePrincipal"]').type('abcde')
        cy.contains('Concluir').click()

        cy.contains('inválido').should('exist')
    })
    it('Campo telefone não deve aceitar mais que 11 dígitos', () => {

        cy.get('input[name="pessoa.telefonePrincipal"]')
            .clear()
            .type('11999999999999999999')

        cy.get('input[name="pessoa.telefonePrincipal"]')
            .then(($input) => {
                const value = $input.val()
                expect(value.length).to.be.lessThan(16)
            })
    })
    it('Botão Avançar do formulário deveria ir para parte 2 do formulário', () => {
        cy.get('[name="pessoa.nome"]').type('Carlos Henrique')
        cy.get('[name="pessoa.telefonePrincipal"]').type('18991855010')
        cy.get('[name="pessoa.emailPrincipal"]').type('carlos@gmail.com')

        cy.contains('AVANÇAR').click()


        cy.contains('2 / 2').should('be.visible')
    })
    it('Botão quero me certificar deve levar ao site da rubeus', () => {

        cy.contains('Quero me certificar')
            .should('have.attr', 'href')
            .and('include', 'rubeus.com.br')

    })




})