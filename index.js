const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
require("dotenv").config();


app.get("/", (req, res) => {
    res.send("hello world")
})

app.get("/home", (req, res) => {
    res.send("this is a home page")
    
})

app.get("/about", (req, res) => {
    res.send("this is an about page")
})

app.get("/contact", (req, res) => {
    res.send("this is a contact page")
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})

const connectionString = process.env.CONNECTION_STRING;
mongoose.connect(connectionString)
 .then(() => console.log("connected to MongoDB"))
 .catch((err) => console.error("Error connecting to MongoDB:", err)); 