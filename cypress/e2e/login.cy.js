describe('Suite de Pruebas de Login E2E', () => {
  it('Debe ingresar satisfactoriamente con credenciales válidas', () => {
    // 1. ARRANGE (Preparar el entorno)
    // Ordenamos al navegador visitar la URL
    cy.visit('https://the-internet.herokuapp.com/login');

    // 2. ACT (Acciones del usuario)
    // Escribir el usuario
    cy.get('#username').type('tomsmith');
    // Escribir la contraseña
    cy.get('#password').type('SuperSecretPassword!');
    // Hacer clic en el botón (usando clase CSS) 
    cy.get('.radius').click();

    // 3. ASSERT (Verificaciones de negocio)
    // Verificamos que la URL cambió al área segura 
    cy.url().should('include', '/secure');

    // Verificamos que aparezca la alerta de éxito verde
    cy.contains('You logged into a secure area!').should('be.visible');
  });
  it('Debe mostrar error al ingresar una clave incorrecta', () => {
    // Casos de prueba negativos (Edge Cases)
    cy.visit('https://the-internet.herokuapp.com/login');
    cy.get('#username').type('tomsmith');
    cy.get('#password').type('ClaveEquivocada123'); 
    cy.get('.radius').click();

    // Verificamos que la URL NO cambió 
    cy.url().should('not.include', '/secure');
    // Verificamos la alerta de error roja
    cy.contains('Your password is invalid!').should('be.visible');
  });
});
