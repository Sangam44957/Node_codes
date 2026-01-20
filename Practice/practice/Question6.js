// Create an Express application that accepts course and user through textboxes then sets both as 
// cookies with a 1 minute expiry time .Include a button or link 
// to clear a button or link to clear the cookies when clicked 

import express from 'express';
import cookieParser from 'cookie-parser';
const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send(`
        <html>
            <body>
                <h2>Set Cookies</h2>
                <form method="POST" action="/set">
                    <label>Course: <input type="text" name="course" required></label><br><br>
                    <label>User: <input type="text" name="user" required></label><br><br>
                    <button type="submit">Set Cookies</button>
                </form>
                <br>
                <a href="/clear">Clear Cookies</a>
            </body>
        </html>
    `);
});

app.post('/set', (req, res) => {
    const { course, user } = req.body;
    res.cookie('course', course, { maxAge: 60000 }); // 1 minute
    res.cookie('user', user, { maxAge: 60000 }); // 1 minute
    res.send('Cookies set successfully! <a href="/">Go back</a>');
});

app.get('/clear', (req, res) => {
    res.clearCookie('course');
    res.clearCookie('user');
    res.send('Cookies cleared! <a href="/">Go back</a>');
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
