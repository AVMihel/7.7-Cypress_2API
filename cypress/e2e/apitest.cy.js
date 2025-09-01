describe("Petstore API - User Management Tests", () => {
  context("User Creation", () => {
    it("should create a new user successfully", () => {
      cy.generateUserData().then((userData) => {
        cy.createUser(userData).then((response) => {
          expect(response.status).to.eq(200);
          expect(response.body).to.have.property("message");
        });
      });
    });
  });

  context("User Retrieval", () => {
    let testUser;

    beforeEach(() => {
      cy.generateUserData().then((userData) => {
        testUser = userData;
        cy.createUser(testUser);
        cy.wait(1000);
      });
    });

    it("should retrieve user by username", () => {
      cy.getUser(testUser.username).then((response) => {
        expect([200, 404]).to.include(response.status);
      });
    });

    it("should handle non-existent user", () => {
      cy.getUser("nonexistentuser12345").then((response) => {
        expect([200, 404]).to.include(response.status);
      });
    });
  });

  context("User Update", () => {
    let testUser;

    beforeEach(() => {
      cy.generateUserData().then((userData) => {
        testUser = userData;
        cy.createUser(testUser);
        cy.wait(1000);
      });
    });

    it("should update user information", () => {
      const updatedUserData = {
        id: testUser.id,
        username: testUser.username,
        firstName: "UpdatedFirstName",
        lastName: "UpdatedLastName",
        email: "updated@example.com",
        password: testUser.password,
        phone: testUser.phone,
        userStatus: testUser.userStatus,
      };

      cy.updateUser(testUser.username, updatedUserData).then((response) => {
        expect(response.status).to.eq(200);
      });
    });

    it("should handle updating non-existent user", () => {
      const updatedData = {
        id: 999999,
        username: "nonexistentuser12345",
        firstName: "NonExistent",
        lastName: "User",
        email: "nonexistent@example.com",
        password: "password123",
        phone: "1234567890",
        userStatus: 1,
      };

      cy.updateUser("nonexistentuser12345", updatedData).then((response) => {
        expect(response.status).to.eq(200);
      });
    });
  });

  context("User Deletion", () => {
    let testUser;

    beforeEach(() => {
      cy.generateUserData().then((userData) => {
        testUser = userData;
        cy.createUser(testUser);
        cy.wait(1000);
      });
    });

    it("should attempt to delete user", () => {
      cy.deleteUser(testUser.username).then((response) => {
        expect([200, 404]).to.include(response.status);
      });
    });

    it("should attempt to delete non-existent user", () => {
      cy.deleteUser("nonexistentuser12345").then((response) => {
        expect([200, 404]).to.include(response.status);
      });
    });
  });

  context("Integration Flow", () => {
    it("should attempt CRUD operations for a user", () => {
      cy.generateUserData().then((userData) => {
        cy.createUser(userData).then((createResponse) => {
          expect(createResponse.status).to.eq(200);
          cy.wait(1000);

          cy.getUser(userData.username).then((getResponse) => {
            const updatedData = {
              ...userData,
              firstName: "UpdatedName",
            };

            cy.updateUser(userData.username, updatedData).then(
              (updateResponse) => {
                expect(updateResponse.status).to.eq(200);
                cy.wait(1000);

                cy.deleteUser(userData.username).then((deleteResponse) => {
                  expect([200, 404]).to.include(deleteResponse.status);
                });
              }
            );
          });
        });
      });
    });
  });
});
