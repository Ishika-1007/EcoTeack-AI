const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let reports = [];

app.get("/", (req, res) => {
    res.send("EcoTrack AI Backend is Running!");
});

app.get("/reports", (req, res) => {
    res.json(reports);
});

app.post("/reports", (req, res) => {
    const report = {
        id: Date.now(),
        name: req.body.name,
        location: req.body.location,
        category: req.body.category,
        description: req.body.description,
        status: "Pending"
    };

    reports.push(report);

    res.json({
        message: "Waste report submitted successfully!",
        report
    });
});

app.listen(5000, () => {
    console.log("EcoTrack AI server running on port 5000");
});
