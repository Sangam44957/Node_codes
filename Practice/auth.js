
const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse URL-encoded bodies (as sent by HTML forms)
app.use(express.urlencoded({ extended: true }));

// Middleware to check credentials
const checkCredentials = (req, res, next) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'admin') {
        next();
    } else {
        res.send('You are not a valid user');
    }
};

// Route to display the form
app.get('/', (req, res) => {
    res.send(`
        <form action="/login" method="post">
            <label for="username">Username:</label>
            <input type="text" id="username" name="username"><br><br>
            <label for="password">Password:</label>
            <input type="password" id="password" name="password"><br><br>
            <input type="submit" value="Submit">
        </form>
    `);
});

// Route to handle form submission
app.post('/login', checkCredentials, (req, res) => {
    res.send('You are logged in');
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
