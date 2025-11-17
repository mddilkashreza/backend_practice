const express  = require("express");

const app = express();

// home route
app.get("/", (req, res) => {
    res.send("Calculator API is running....");
});

// add 
// example: /add?num1=5&num2=10
app.get("/add", (req, res) => {
    const a = Number(req.query.a);
    const  b = Number(req.query.b);

    res.json({result: a + b});
});

// subtract
// example: /subtract?num1=10&num2=5
app.get("/substract", (req, res) => {
    const a  = Number(req.query.a);
    const b = Number(req.query.b);

    res.json({result : a- b});
});
// multiply
// example: /multiply?num1=5&num2=10
app.get("/multiply",  (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    res.json({result : a * b});
});

// divide
// example: /divide?num1=10&num2=5
app.get("/divide", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);


    if (b === 0) return res.json({error: "connot divide by zero:"});
    res.json({result : a / b});
});


// SERVER
app.listen(3000, () => {
    console.log("Server running at:");
    console.log("http://localhost:3000/add?a=7&b=8");
    console.log("http://localhost:3000/substract?a=7&b=8");
    console.log("http://localhost:3000/multiply?a=7&b=8");
    console.log("http://localhost:3000/divide?a=7&b=8");
});


