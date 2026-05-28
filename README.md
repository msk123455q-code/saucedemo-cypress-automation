# SauceDemo E2E UI Automation Project

This repository contains an end-to-end UI automation testing framework built for the **SauceDemo** web application (`https://www.saucedemo.com/`). The project is completed as part of **Assignment No. 6 – Cypress Automation**.

It implements industry-standard best practices, including the **Page Object Model (POM)** pattern, reusable custom commands, and structured test assertions to ensure a maintainable and robust automation suite.

---

## 🚀 Learning Objectives Achieved
* Configured and initialized a native Cypress testing framework environment.
* Implemented a scalable architecture separating test specs from page locators using **Page Object Model (POM)**.
* Built reusable custom commands to handle frequently repeated UI flows (e.g., automated logins).
* Developed comprehensive test suites handling both negative paths (login failures) and positive paths (successful navigation and assertions).

---

## 🛠️ Tools & Technologies Used
* **Framework:** Cypress (v13+)
* **Language:** JavaScript (ES6)
* **Runtime Environment:** Node.js
* **Design Pattern:** Page Object Model (POM)
* **Execution Browsers:** Electron / Chrome

---

## 📁 Project Folder Structure
```text
saucedemo-cypress-automation/
├── cypress/
│   ├── e2e/
│   │   └── saucedemo.cy.js       # Main End-to-End Test Suite (Tasks 2, 3, & 4)
│   ├── pageObjects/              # Page Object Model layer (Task 6)
│   │   ├── LoginPage.js
│   │   ├── InventoryPage.js
│   │   └── ProductPage.js
│   └── support/
│       ├── commands.js           # Reusable Custom Commands (Task 5)
│       └── e2e.js
├── .gitignore                    # Prevents node_modules tracking
├── cypress.config.js             # Cypress framework configurations
├── package.json                  # Dependencies tracking
└── README.md                     # Documentation
