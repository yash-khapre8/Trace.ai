describe('TC_07: Dashboard History Updates Without Manual Reload After Submission', () => {
  const qaEmail = 'qa.user@example.com';
  const qaPassword = 'Test@1234';

  it('TC_07_verifyDashboardHistoryUpdatesWithoutReload', () => {
    // Ensure logged in via API and token stored in localStorage
    cy.visit('/login');
    cy.loginByApi(qaEmail, qaPassword);

    // Visit Submit Code page
    cy.visit('/submit');
    cy.get('.editor-wrapper .monaco-editor', { timeout: 15000 }).should('be.visible');

    const sampleCode = `function subtract(a, b) { return a - b; } // CY_${Date.now()}`;

    // Wait for Monaco editor and enter code via focused textarea so React onChange fires
    cy.get('.monaco-editor .view-lines').click();
    cy.get('.monaco-editor textarea.inputarea')
      .focus()
      .type('{selectall}{backspace}', { force: true });
    cy.document().then((doc) => {
      doc.execCommand('insertText', false, sampleCode);
    });

    cy.intercept('POST', '**/api/review/submit').as('submitReview');
    cy.intercept('GET', '**/api/review/history*').as('getHistory');

    // Submit code
    cy.get('button.btn-trace').should('not.be.disabled').click();

    // Wait for POST /api/review/submit and assert 200
    cy.wait('@submitReview').then((interception) => {
      expect(interception.response.statusCode).to.eq(200);
      expect(interception.response.body.success).to.eq(true);
    });

    // Assert AI review renders
    cy.get('.result-section .review-result').should('be.visible');
    cy.get('.summary-card p').should('not.be.empty');

    // Navigate to Dashboard via in-app navigation (NOT cy.visit)
    cy.contains('nav button', 'Dashboard').click();
    cy.url().should('include', '/dashboard');

    // Wait for history API and assert the new submission appears at the top
    cy.wait('@getHistory').its('response.statusCode').should('eq', 200);
    cy.get('.submissions-list .submission-card')
      .first()
      .should('be.visible')
      .within(() => {
        cy.get('.lang-badge').should('contain.text', 'javascript');
        cy.get('.card-body p').should('not.be.empty');
      });

    cy.screenshot('TC07_dashboard_history_updated');
  });
});
