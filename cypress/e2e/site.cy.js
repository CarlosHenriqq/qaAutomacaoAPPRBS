Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

describe('Testes Site - Qualidade APPRBS', () => {

    beforeEach(() => {
        cy.visit('https://qualidade.apprbs.com.br/site')
    })

    it('Botão "Inscreva-se" deve redirecionar corretamente', () => {
        cy.contains('Inscreva-se').click()
        cy.url().should('not.eq', 'https://qualidade.apprbs.com.br/site')
    })

    it('Atendimento e WhatsApp não deveriam levar para mesma URL', () => {
        cy.contains('Atendimento')
            .invoke('attr', 'href')
            .then((hrefAtendimento) => {

                cy.contains('WhatsApp')
                    .invoke('attr', 'href')
                    .then((hrefWhatsapp) => {
                        expect(hrefAtendimento).to.not.equal(hrefWhatsapp)
                    })
            })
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
})