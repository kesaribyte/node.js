
const express = require("express");
const notemodel = require("./model/note.model");

const app = express();

app.use(express.json());

// POST - Create a note
app.post("/notes", async (req, res) => {
    try {
        const data = req.body;

        const note = await notemodel.create({
            title: data.title,
            description: data.description,
        });

        res.status(201).json({
            message: "note created successfully",
            note: note,
        });

    } catch (error) {
        res.status(500).json({
            message: "something went wrong",
            error: error.message,
        });
    }
});

// GET - Get all notes
app.get("/notes", async (req, res) => {
    try {
        const notes = await notemodel.find();

        res.status(200).json({
            message: "notes fetched successfully",
            notes: notes,
        });

    } catch (error) {
        res.status(500).json({
            message: "something went wrong",
            error: error.message,
        });
    }
});

module.exports = app;
