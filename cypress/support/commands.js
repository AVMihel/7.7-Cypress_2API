// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Базовые команды для Petstore API
Cypress.Commands.add('createPet', (petData) => {
    return cy.request({
        method: 'POST',
        url: 'https://petstore.swagger.io/v2/pet',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: petData,
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getPet', (petId) => {
    return cy.request({
        method: 'GET',
        url: `https://petstore.swagger.io/v2/pet/${petId}`,
        headers: {
            'Accept': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('updatePet', (petData) => {
    return cy.request({
        method: 'PUT',
        url: 'https://petstore.swagger.io/v2/pet',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: petData,
        failOnStatusCode: false
    });
});

Cypress.Commands.add('deletePet', (petId) => {
    return cy.request({
        method: 'DELETE',
        url: `https://petstore.swagger.io/v2/pet/${petId}`,
        headers: {
            'Accept': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('generatePetData', (categoryName = 'dogs', status = 'available') => {
    const uniqueId = Math.floor(Math.random() * 10000);
    
    return {
        id: uniqueId,
        category: {
            id: uniqueId + 1000,
            name: categoryName
        },
        name: `Pet_${uniqueId}`,
        photoUrls: [
            `https://example.com/pet${uniqueId}.jpg`
        ],
        tags: [
            {
                id: uniqueId + 2000,
                name: `tag_${uniqueId}`
            }
        ],
        status: status
    };
});

Cypress.Commands.add('createUser', (userData) => {
    return cy.request({
        method: 'POST',
        url: 'https://petstore.swagger.io/v2/user',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: userData,
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getUser', (username) => {
    return cy.request({
        method: 'GET',
        url: `https://petstore.swagger.io/v2/user/${username}`,
        headers: {
            'Accept': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add("updateUser", (username, userData) => {
  return cy.request({
    method: "PUT",
    url: `https://petstore.swagger.io/v2/user/${username}`,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: userData,
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('deleteUser', (username) => {
    return cy.request({
        method: 'DELETE',
        url: `https://petstore.swagger.io/v2/user/${username}`,
        headers: {
            'Accept': 'application/json'
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('generateUserData', () => {
    const uniqueId = Math.floor(Math.random() * 10000);
    
    return {
        id: uniqueId,
        username: `testuser_${uniqueId}`,
        firstName: `FirstName_${uniqueId}`,
        lastName: `LastName_${uniqueId}`,
        email: `user${uniqueId}@example.com`,
        password: `password${uniqueId}`,
        phone: `+123456789${uniqueId}`,
        userStatus: 1
    };
});

Cypress.Commands.add(
  "waitForUserCreation",
  (username, maxAttempts = 5, delay = 1000) => {
    const checkUser = (attempt = 1) => {
      cy.getUser(username).then((response) => {
        if (response.status === 200 || attempt >= maxAttempts) {
          return cy.wrap(response);
        }        
      });
    };

    return checkUser();
  }
);
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })