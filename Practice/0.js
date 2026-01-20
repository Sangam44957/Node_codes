import express from 'express';
const app = express();
import cookieParser from 'cookie-parser';
app.use(cookieParser());
app.use(express.static('public'));
app.get('/set-theme/:mode', (req, res) => {
    const theme = req.params.mode === 'dark' ? 'dark' : 'light';
    res.cookie('theme', theme);
    res.redirect('/');
});
app.get('/',(req,res)=>{ 
    const theme = req.cookies.theme
    res.send(`
        <html>
        <head>
            <title>Theme Switcher</title>
            <link rel='stylesheet' href="styles/${theme || 'light'}.css"/>
        </head>     
        <body>
            <div class="container">
                <h1>🎨  Theme Switcher</h1>
                <div class="theme-info">
                    <p>Current theme: <span class="theme-name">${theme || 'light'}</span></p>
                </div>
                <div class="theme-buttons">
                    <a href="/set-theme/light" class="btn light-btn">☀️ Light Theme</a>
                    <a href="/set-theme/dark" class="btn dark-btn">🌙 Dark Theme</a>
                </div>
            </div>
        </body>
        </html>
    `)
    })
    app.listen(3000,()=>{
        console.log("Server running on http://localhost:3000");
    });