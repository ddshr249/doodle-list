const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Note = require("./models/Note");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/doodleDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/notes", async(req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

app.post("/notes", async(req, res) => {

  const newNote = new Note({
    text: req.body.text
  });

  await newNote.save();

  res.json(newNote);
});

app.delete("/notes/:id", async(req, res) => {

  await Note.findByIdAndDelete(req.params.id);

  res.json({
    message: "Deleted"
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});