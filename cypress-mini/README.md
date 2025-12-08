

#  Cypress Automation Project for iConcile Technologies Private Limited.


This project is made for the internship assignment.
It includes UI testing, API testing, and one End-to-End flow using Cypress.


## What This Project Covers
| Type of Test | What is done                                     |
| ------------ | ------------------------------------------------ |
| UI Tests     | Text fields, dropdown, autocomplete, table       |
| API Tests    | Create, Read, Update, Delete (ReqRes API)        |
| End-to-End   | Fill form → Send API request → Validate response |

Everything is automated using Cypress.


## Project Structure
cypress/
 └── e2e/
      ├── ui-tests.cy.js      # UI automation
      ├── api-tests.cy.js     # API CRUD automation
      └── e2e-flow.cy.js      # End-to-End test
cypress.config.js             # Cypress config
README.md                     # This file


## 1️ UI Testing (Material UI)
UI automation includes:

✔ Typing values in Text Fields
✔ Selecting from Dropdown
✔ Selecting value using Autocomplete
✔ Validating Table rows and cell values
 File → `ui-tests.cy.js`
URL used → [https://mui.com/material-ui/](https://mui.com/material-ui/)


## 2️ API Testing (ReqRes)
APIs tested:

| Method | Endpoint          |
| ------ | ----------------- |
| POST   | /api/users        |
| GET    | /api/users?page=2 |
| PUT    | /api/users/2      |
| DELETE | /api/users/2      |

 File → `api-tests.cy.js`
API URL → [https://reqres.in/](https://reqres.in/)

Note: Sometimes the API returns **403**, but the script handles it.


## 3️ End-to-End Test
Flow included:

1. Fill name + job in text fields
2. Send POST API request
3. Check response contains `id` and `createdAt`

 File → `e2e-flow.cy.js`


##  How To Run

### Install packages


npm install


### Open Cypress runner


npx cypress open


### Run all tests in terminal


npx cypress run


##  Assignment Status

| Task            | Done |
| --------------- | ---- |
| UI Tests        | ✔    |
| API Tests       | ✔    |
| End-to-End Test | ✔    |

