describe("Person Details Page", () => {
  it("should display person details for Luke Skywalker", () => {
    cy.visit("/people/1");

    // Check if name is displayed
    cy.contains("Luke Skywalker").should("be.visible");

    // Check if basic info is displayed
    cy.contains("Height").should("be.visible");
    cy.contains("Gender").should("be.visible");
    cy.contains("Birth Year").should("be.visible");

    // Check if films section is displayed
    cy.contains("Movies").should("be.visible");
  });

  it("should display films list", () => {
    cy.visit("/people/1");

    // Wait for films to load
    cy.contains("A New Hope", { timeout: 10000 }).should("be.visible");
  });

  it("should navigate back to search when clicking back button", () => {
    cy.visit("/people/1");

    // Wait for page to load
    cy.contains("Luke Skywalker").should("be.visible");

    // Click back button
    cy.contains("BACK TO SEARCH").click();

    // Verify navigation
    cy.url().should("eq", Cypress.config().baseUrl + "/");
  });

  it("should navigate to film details when clicking a film link", () => {
    cy.visit("/people/1");

    // Wait for films to load
    cy.contains("A New Hope", { timeout: 10000 }).should("be.visible");

    // Click on a film
    cy.contains("A New Hope").click();

    // Verify navigation to movie page
    cy.url().should("include", "/movies/");
  });

  it("should show 404 for non-existent person", () => {
    cy.visit("/people/99999", { failOnStatusCode: false });

    // Next.js should show not-found page
    cy.contains("404").should("be.visible");
  });
});
