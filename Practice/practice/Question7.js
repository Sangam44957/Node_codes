// Create a node.js express application that tracks how many times a user
//  has visited the homepage using cookie-session.

import express from 'express';
import cookieSession from 'cookie-session';
const app = express();

app.use(cookieSession({
    name: 'visitSession',
    keys: ['secret-key'],
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
}));

app.get('/', (req, res) => {
    if (req.session.visits) {
        req.session.visits++;
    } else {
        req.session.visits = 1;
    }
    
    res.send(`
        <h1>Welcome to Homepage!</h1>
        <p>You have visited this page <strong>${req.session.visits}</strong> time(s).</p>
        <a href="/reset">Reset Counter</a>
    `);
});

app.get('/reset', (req, res) => {
    req.session = null;
    res.send('Visit counter reset! <a href="/">Go back to homepage</a>');
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});