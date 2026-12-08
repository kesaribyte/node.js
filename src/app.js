
const express = require("express");

const app = express();
app.use(express.json());

const notes = [];

// POST - Create a note
app.post("/notes", (req, res) => {
    notes.push(req.body);

    res.status(201).json({
        message: "Note created successfully"
    });
});

// GET - Fetch all notes
app.get("/notes", (req, res) => {
    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    });
});

// DELETE - Delete a note
app.delete("/notes/:index", (req, res) => {
    const index = Number(req.params.index);

    if (index < 0 || index >= notes.length) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    notes.splice(index, 1);

    res.status(200).json({
        message: "Note deleted successfully"
    });
});

// PATCH - Update note description
app.patch("/notes/:index", (req, res) => {
    const index = Number(req.params.index);

    if (index < 0 || index >= notes.length) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    const desc = req.body.desc;
    notes[index].desc = desc;

    res.status(200).json({
        message: "Note updated successfully",
        note: notes[index]
    });
});

module.exports = app;
