const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

app.set("view engine", "ejs");

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/eventdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const registrationSchema = new mongoose.Schema({
    fullname: String,
    email: String,
    phone: String,
    event: String,
    message: String
});

const Registration = mongoose.model("Registration", registrationSchema);

// ======= ADMIN LOGIN ========
const ADMIN_USER = "admin";
const ADMIN_PASS = "12345";

app.post("/admin/login", (req, res) => {
    if (req.body.username === ADMIN_USER && req.body.password === ADMIN_PASS) {
        res.sendFile(__dirname + "/admin-dashboard.html");
    } else {
        res.send("<h2>Incorrect Login</h2>");
    }
});

// ======= FETCH PARTICIPANTS ========
app.get("/admin/participants", async (req, res) => {
    const data = await Registration.find();
    res.json(data);
});

// ======= DELETE RECORD ========
app.get("/admin/delete/:id", async (req, res) => {
    await Registration.deleteOne({ _id: req.params.id });
    res.redirect("/admin-dashboard.html");
});

// ======= EDIT FORM PAGE ========
app.get("/admin/edit/:id", async (req, res) => {
    const user = await Registration.findById(req.params.id);

    res.render("admin-edit", {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
        phone: user.phone,
        event: user.event,
        message: user.message
    });
});

// ======= UPDATE RECORD ========
app.post("/admin/update", async (req, res) => {
    await Registration.updateOne(
        { _id: req.body.id },
        {
            fullname: req.body.fullname,
            email: req.body.email,
            phone: req.body.phone,
            event: req.body.event,
            message: req.body.message
        }
    );

    res.redirect("/admin-dashboard.html");
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
