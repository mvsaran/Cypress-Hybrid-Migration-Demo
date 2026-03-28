const cp = require('child_process');
try {
  let out = cp.execSync('npx cypress run --spec cypress/e2e/traditional/login.cy.js --headless', {encoding: 'utf-8', env: {...process.env, NO_COLOR: '1'}});
  console.log(out);
} catch (e) {
  console.log("ERROR OUTPUT:\n", e.stdout);
}
