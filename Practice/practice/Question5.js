// Create an Express application that displauus a simple HTML form asking for a username and password.
// When the user submits the form:
// 1. Middleware should check if both username and password are "admin"
// 2. If correct ->display "You are logged in"
// 3. If not->display "You are not a valid user"
    
import express from 'express';
const app = express();

app.use(express.urlencoded({ extended: false }));

const authMiddleware = (req, res, next) => {
    const { username, password } = req.body;
    
    if (username === 'admin' && password === 'admin') {
        next();
    } else {
        res.send('You are not a valid user');
    }
};

app.get('/', (req, res) => {
    res.send(`
        <html>
            <body>
                <h2>Login Form</h2>
                <form method="POST" action="/login">
                    <label>Username: <input type="text" name="username" required></label><br><br>
                    <label>Password: <input type="password" name="password" required></label><br><br>
                    <button type="submit">Submit</button>
                </form>
            </body>
        </html>
    `);
});

app.post('/login', authMiddleware, (req, res) => {
    res.send('You are logged in');
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
