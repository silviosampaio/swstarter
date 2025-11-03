describe("Movie Details Page", () => {
  it("should display movie details for A New Hope", () => {
    cy.visit("/movies/1");

    // Check if title is displayed
    cy.contains("A New Hope").should("be.visible");

    // Check if opening crawl section is displayed
    cy.contains("Opening Crawl").should("be.visible");

    // Check if characters section is displayed
    cy.contains("Characters").should("be.visible");
  });

  it("should display opening crawl text", () => {
    cy.visit("/movies/1");

    // Check if opening crawl has content
    cy.contains("It is a period of civil war", { timeout: 10000 }).should(
      "be.visible"
    );
  });

  it("should display characters list", () => {
    cy.visit("/movies/1");

    // Wait for characters to load
    cy.contains("Luke Skywalker", { timeout: 10000 }).should("be.visible");
  });

  it("should navigate back to search when clicking back button", () => {
    cy.visit("/movies/1");

    // Wait for page to load
    cy.contains("A New Hope").should("be.visible");

    // Click back button
    cy.contains("BACK TO SEARCH").click();

    // Verify navigation
    cy.url().should("eq", Cypress.config().baseUrl + "/");
  });

  it("should navigate to person details when clicking a character link", () => {
    cy.visit("/movies/1");

    // Wait for characters to load
    cy.contains("Luke Skywalker", { timeout: 10000 }).should("be.visible");

    // Click on a character
    cy.contains("Luke Skywalker").click();

    // Verify navigation to person page
    cy.url().should("include", "/people/");
  });

  it("should show 404 for non-existent movie", () => {
    cy.visit("/movies/99999", { failOnStatusCode: false });

    // Next.js should show not-found page
    cy.contains("404").should("be.visible");
  });
});
