// Implement a custom middleware called authentication in Express.js 
// that checks wheather the user is an admin or not .IF the URL contains? 
// admin = true ,allow access to the /user route and print response.otherwise
// ,respond with "You are nto authenticated " on the browsetr as well as print on console

// localhost :3000user ?admin = false

import express from 'express';
const app = express();

const authentication = (req, res, next) => {
    const isAdmin = req.query.admin === 'true';
    if (isAdmin) {
        next();
    } else {
        res.send('You are not authenticated');
    }
};

app.get('/user', authentication, (req, res) => {
    res.send('Welcome Admin! You have access to the user route.');
    console.log('Admin accessed the user route');
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000/user');
});