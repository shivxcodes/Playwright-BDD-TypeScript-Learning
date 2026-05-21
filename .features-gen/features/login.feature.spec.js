// Generated from: features\login.feature
import { test } from "playwright-bdd";

test.describe('Login Functionality', () => {

  test.describe('Login validation', () => {

    test('Example #1', async ({ Given, When, Then, page }) => { 
      await Given('user opens login page', null, { page }); 
      await When('user enters "Admin" and "admin123"'); 
      await Then('user should see "dashboard"', null, { page }); 
    });

    test('Example #2', async ({ Given, When, Then, page }) => { 
      await Given('user opens login page', null, { page }); 
      await When('user enters "wronguser" and "wrongpass"'); 
      await Then('user should see "Invalid"', null, { page }); 
    });

    test('Example #3', async ({ Given, When, Then, page }) => { 
      await Given('user opens login page', null, { page }); 
      await When('user enters "test" and "test123"'); 
      await Then('user should see "Invalid"', null, { page }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":8,"pickleLine":11,"tags":[],"steps":[{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user opens login page","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user enters \"Admin\" and \"admin123\"","stepMatchArguments":[{"group":{"start":12,"value":"\"Admin\"","children":[{"start":13,"value":"Admin","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":24,"value":"\"admin123\"","children":[{"start":25,"value":"admin123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then user should see \"dashboard\"","stepMatchArguments":[{"group":{"start":16,"value":"\"dashboard\"","children":[{"start":17,"value":"dashboard","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":14,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":15,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user opens login page","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user enters \"wronguser\" and \"wrongpass\"","stepMatchArguments":[{"group":{"start":12,"value":"\"wronguser\"","children":[{"start":13,"value":"wronguser","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":28,"value":"\"wrongpass\"","children":[{"start":29,"value":"wrongpass","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then user should see \"Invalid\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Invalid\"","children":[{"start":17,"value":"Invalid","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":20,"pickleLine":13,"tags":[],"steps":[{"pwStepLine":21,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user opens login page","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user enters \"test\" and \"test123\"","stepMatchArguments":[{"group":{"start":12,"value":"\"test\"","children":[{"start":13,"value":"test","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":23,"value":"\"test123\"","children":[{"start":24,"value":"test123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then user should see \"Invalid\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Invalid\"","children":[{"start":17,"value":"Invalid","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end