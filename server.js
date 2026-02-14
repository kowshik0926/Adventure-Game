const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/choice', (req, res) => {
    const choice = req.body.option.toLowerCase();
    let message;

    if (choice === "leave") {
        message = "You chose to leave. Game Over 👋";
    } else if (choice === "enter") {
        message = "You entered the cave. A treasure awaits! 🎉";
    } else {
        message = "Invalid option ❌. Type 'leave' or 'enter'.";
    }

    res.send(`
        <h1>${message}</h1>
        <a href="/">Try Again</a>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});