Feature: Login Functionality

Scenario Outline: Login validation

Given user opens login page
When user enters "<username>" and "<password>"
Then user should see "<result>"

Examples:
| username  | password  | result        |
| Admin     | admin123  | dashboard     |
| wronguser | wrongpass | Invalid       |
| test      | test123   | Invalid       |