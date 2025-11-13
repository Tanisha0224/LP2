const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/eventdb")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log("Error:", err));

// Schema for Registration Form
const registrationSchema = new mongoose.Schema({
    fullname: String,
    email: String,
    phone: String,
    event: String,
    message: String
});

const Registration = mongoose.model("Registration", registrationSchema);

// Route to handle form submission
app.post("/register", async (req, res) => {
    const newEntry = new Registration({
        fullname: req.body.fullname,
        email: req.body.email,
        phone: req.body.phone,
        event: req.body.event,
        message: req.body.message
    });

    try {
        await newEntry.save();
        res.send("<h2>Registration Successful!</h2>");
    } catch (err) {
        res.send("<h2>Something went wrong!</h2>");
    }
});

// Server Start
app.listen(3000, () => {
    console.log("Server running on: http://localhost:3000");
});
