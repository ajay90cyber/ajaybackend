const express = require('express');
const app = express();
const port = 4000;

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/login', (req, res) => {
    res.send('<h1>Please login at node</h1>');
});

app.get('/youtube', (req, res) => {
    res.send('<h1>Lets go</h2>');
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});