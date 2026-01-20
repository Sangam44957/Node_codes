import express from 'express';
import fs from 'fs';
import { body, validationResult } from 'express-validator';
const app = express();
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
app.use(express.urlencoded({ extended: true }));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'formval.html'));

})
app.post('/submit',[body('name').notEmpty().withMessage('Name is required'),body('email').isEmail().withMessage('A valid email is required')], (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        const errorMessage = errors.array().map(err => `<li>${err.msg}</li>.join('')`);
        return res.status(400).send(`Please fill all the fields correctly. <a href='/'>Go back</a> <br><pre>${JSON.stringify(errors.array(), null, 2)}</pre>`);
        return res.send(`
            <h3>Form Submission failed!</h3>
            <ul>${errorMessage}</ul>`)
    }
    res.send(`<h2> Success </h2> <p>Name: ${req.body.name} <br>Email: ${req.body.email}</p>`)
})
app.listen(3000, () => {
    console.log("Server is running on port 3000 http://localhost:3000/")
})