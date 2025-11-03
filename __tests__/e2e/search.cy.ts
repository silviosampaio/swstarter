describe("Search Page", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should load the search page", () => {
    cy.contains("What are you searching for?").should("be.visible");
  });

  it("should search for people", () => {
    // Select people radio button
    cy.get('input[type="radio"][value="people"]').check();

    // Type search query
    cy.get('input[type="text"]').type("Luke");

    // Wait for results (debounce)
    cy.wait(500);

    // Check if results appear
    cy.contains("Luke Skywalker").should("be.visible");
  });

  it("should search for movies", () => {
    // Select movies radio button
    cy.get('input[type="radio"][value="movies"]').check();

    // Type search query
    cy.get('input[type="text"]').type("Empire");

    // Wait for results (debounce)
    cy.wait(500);

    // Check if results appear
    cy.contains("The Empire Strikes Back").should("be.visible");
  });

  it("should navigate to person details when clicking a result", () => {
    // Select people and search
    cy.get('input[type="radio"][value="people"]').check();
    cy.get('input[type="text"]').type("Luke");
    cy.wait(500);

    // Verify result appears
    cy.contains("Luke Skywalker").should("be.visible");

    // Click on "SEE DETAILS" button
    cy.contains("button", "SEE DETAILS").first().click();

    // Wait for navigation and page load
    cy.url({ timeout: 10000 }).should("include", "/people/");
  });

  it("should navigate to movie details when clicking a result", () => {
    // Select movies and search
    cy.get('input[type="radio"][value="movies"]').check();
    cy.get('input[type="text"]').type("Empire");
    cy.wait(500);

    // Verify result appears
    cy.contains("The Empire Strikes Back").should("be.visible");

    // Click on "SEE DETAILS" button
    cy.contains("button", "SEE DETAILS").first().click();

    // Wait for navigation and page load
    cy.url({ timeout: 10000 }).should("include", "/movies/");
  });

  it("should show no results message for invalid search", () => {
    cy.get('input[type="radio"][value="people"]').check();
    cy.get('input[type="text"]').type("xyzabc123notfound");
    cy.wait(500);

    cy.contains("No results found").should("be.visible");
  });
});
