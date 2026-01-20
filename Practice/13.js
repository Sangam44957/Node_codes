// Q7a: Express Student Validation Form
import express from 'express';
const app = express();
app.use(express.urlencoded({extended: true}));

app.get('/', (req, res) => {
    res.send(`
<form method="post" action="/validate">
    Name: <input name="name" required><br>
    Reg No: <input name="regNo" required><br>
    Roll No: <input name="rollNo" required><br>
    Mobile: <input name="mobile" required><br>
    Email: <input name="email" required><br
    <button type="submit">Submit</button>
</form>`);
});

app.post('/validate', (req, res) => {
    const {name, regNo, rollNo, mobile, email} = req.body;
    let errors = [];
    
    if(!name || name.length < 2 || name.length > 50) errors.push('Name: 2-50 chars');
    if(!regNo || regNo.length < 5 || regNo.length > 15) errors.push('Reg No: 5-15 chars');
    if(!rollNo || rollNo.length < 1 || rollNo.length > 10) errors.push('Roll No: 1-10 chars');
    if(!mobile || mobile.length !== 10) errors.push('Mobile: 10 digits');
    if(!email || !email.includes('@')) errors.push('Invalid email');
    
    res.send(errors.length ? `Errors: ${errors.join(', ')}` : 'Valid data!');
});

app.listen(3000, () => console.log('Server at http://localhost:3000'));