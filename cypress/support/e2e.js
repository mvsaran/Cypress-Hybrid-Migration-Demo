import './commands'

// Auto-persistence for loginByApi
// This hook ensures that if a token was fetched via API, it is injected into the app window
// IMMEDIATELY before the app scripts run, preventing redirects to /login.
Cypress.on('window:before:load', (win) => {
    const token = Cypress.env('token');
    if (token) {
        win.localStorage.setItem('token', token);
    }
});
