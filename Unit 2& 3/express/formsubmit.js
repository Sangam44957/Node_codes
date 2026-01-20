import express from 'express';
import fs from 'fs';
const app = express();
import path from'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename =fileURLToPath(import.meta.url)
const __dirname= dirname(__filename)
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`<form action="/submitform" method="POST">
        Username: <input type="text" name="username"/> <br>
        Email: <input type="email" name="email"/><br>
        <input type="submit" value="Submit"/>

    </form>`);

})

app.post('/submitform', (req, res) => {
    const { username, email } = req.body;
    res.send(`<h1>Form Submitted</h1><br>Username: ${username}<br>Email:${email}`);
    console.log(req.body);

    fs.appendFile("store.txt", JSON.stringify(req.body, null, 2), (err) => {
        if (err) return console.log(err)
        console.log("User has submitted the Data");

    })
})
app.listen(3000, () => {
    console.log("Server is running on port 3000")
})
