const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/hotel_management")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const logSchema = new mongoose.Schema({
    category: String,
    plain: String,
    encrypted: String,
    algo: String,
    timestamp: String
});

const Log = mongoose.model("logs", logSchema);

app.post("/save-log", async (req, res) => {
    try {
        const newLog = new Log(req.body);
        await newLog.save();
        res.json({ message: "Log saved successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error saving log" });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
