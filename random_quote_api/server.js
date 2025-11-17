const express = require("express");
const app = express();


const quotes = [
    "The best way to predict the future is to invent it. - Alan Kay",
    "Life is 10% what happens to us and 90% how we react to it. - Charles R. Swindoll",
    "The only way to do great work is to love what you do. - Steve Jobs",
    "If you can dream it, you can achieve it. - Zig Ziglar",
    "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill",
    "Your time is limited, so don't waste it living someone else's life. - Steve Jobs",
];

app.get("/", (req, res) => {
    res.send("Random Quote API is running.");
});

app.get("/quote", (req, res) => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote  = quotes[randomIndex];

    res.json({ dilkash : randomQuote });
});

app.listen(3000, () => {
    console.log("Random Quote API is running on http://localhost:3000");
})