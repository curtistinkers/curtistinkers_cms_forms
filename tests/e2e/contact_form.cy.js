describe('Contact form', () => {

  beforeEach(() => {
    cy.setUp('standard').applyRecipe().visit('/contact');
  });

  after(() => {
    cy.tearDown();
  });

  it('appears in the main menu', () => {
    // Ensure the viewport is wide enough to see the main menu links.
    cy.viewport('macbook-13');
    cy.findByText('Main navigation').parent().find('a:contains("Contact")');
  });

  it('requires all fields', () => {
    cy.findByLabelText('Name').should('have.attr', 'required');
    cy.findByLabelText('Email').should('have.attr', 'required');
    cy.findByLabelText('Message').should('have.attr', 'required');
    cy.findByText('CAPTCHA', { selector: 'fieldset > legend' }).should('exist');
  });

  it('has spam protection', () => {
    // Confirm the Antibot, Honeypot and Friendly CAPTCHA fields exist within the form.
    cy.get('#webform-submission-contact-form-add-form').within(() => {
      cy.get('input[type="hidden"][name="antibot_key"]').should('exist');
      cy.get('input[name="url"]').should('not.be.visible');
      // Confirm the friendly CAPTCHA is present.
      cy.findByText('Click to start verification').should('exist');
    });
  });

});
