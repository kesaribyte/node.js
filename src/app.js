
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
        const notes = await notemodel.find();  //find => [{}, {}, {}] or []
                                               //findone => {} or null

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
//delete - delete a note

app.delete("/notes/:id", async (req, res) => {
    try {
        const noteId = req.params.id;

        const deletedNote = await notemodel.findByIdAndDelete({
            _id: noteId,
        });

        if (!deletedNote) {
            return res.status(404).json({
                message: "note not found",
            });
        }

        res.status(200).json({
            message: "note deleted successfully",
            note: deletedNote,
        });

    } catch (error) {
        res.status(500).json({
            message: "something went wrong",
            error: error.message,
        });
    }
});


app.patch("/notes/:id", async (req, res) =>{
    try {
    const noteid = req.params.id;
    const description = req.body.description;

    await notemodel.findByIdAndUpdate(
        {_id: noteid },
        { description: description });
        
        
        res.status(200).json({
            message: "note updated successfully",
        });

    } catch (error) {
        res.status(500).json({
            message: "something went wrong",
            error: error.message,
        });
    }
});

module.exports = app;
