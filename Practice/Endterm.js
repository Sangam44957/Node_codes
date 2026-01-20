import express from 'express';
import {parse} from'url';
const app = express();
app.use(express.urlencoded({ extended: true }));
app.get('/',(req,res)=>{
    res.send(`<h2> Form Submission </h2>
        <form action="/submit" method="post">
            Name: <input type="text" name="name"><br>
            Email: <input type="email" name="email"><br>
            <button type="submit">Submit</button>
        </form>
    `);
});
const middleware = (req, res, next) => {
    if(!req.body.name || !req.body.email){
        res.send(`Please provide both name and email.`);
    } else {
        res.send(`
             Name: ${req.body.name} <br>
             Email: ${req.body.email} <br>
            <a href="/">Go Back</a>`);
    }
}
app.post('/submit',middleware, (req, res) => {
    // const {name, email} = req.body;
    // res.send(`Form submitted successfully! Name: ${name}, Email: ${email}`);
});
app.listen(3000, () => console.log('Server running on http://localhost:3000'));
