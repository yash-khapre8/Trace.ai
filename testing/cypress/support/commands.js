Cypress.Commands.add('loginByApi', (email, password) => {
  cy.request('POST', 'http://localhost:5001/api/auth/login', {
    email,
    password,
  }).then((res) => {
    expect(res.status).to.eq(200);
    const { token, user } = res.body.data;
    window.localStorage.setItem('token', token);
    window.localStorage.setItem('user', JSON.stringify(user));
  });
});
