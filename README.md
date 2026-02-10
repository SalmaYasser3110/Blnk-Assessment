# SauceDemo Playwright Automation Framework

## Overview
This project automates core user journeys on https://www.saucedemo.com using Playwright with TypeScript.

The framework follows a clean and maintainable structure using:
- Page Object Model (POM)
- Custom Playwright fixtures
- Separated test data
- Failure artifacts (screenshot, video, trace)

## Implemented Test Scenarios

The following scenarios are covered:

1. Successful Login
2. Invalid Login
3. Add product from landing page
4. Remove product from landing page
5. Successful Checkout
6. Checkout validation (missing required field)
7. logout successfully


## Framework Structure

- tests/ → Test specifications grouped by feature
- pages/ → Page Object Model classes
- fixtures/ → Custom test fixtures (logged-in state)
- data/ → Test data separated from logic

## Design Decisions

- Page Object Model was used to separate UI interactions from test logic.
- A custom fixture handles login to avoid duplication.
- Test data is externalized for maintainability.
- Playwright configuration captures screenshots, video, and trace on failures.

## How To Run

Install dependencies:

npm install

Run tests:

npx playwright test

Run in headed mode:

npx playwright test --headed
