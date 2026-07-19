const express = require("express");

const app = express();

const PORT = 3000;

// middleware:

app.use(express.json());

// Temporary Database (Array)
const notes = [
  {
    id: 1,
    title: "Learn Express",
    content: "Build CRUD APIs",
  },
  {
    id: 2,
    title: "Practice",
    content: "Build Notes API",
  },
];

// Root Server
app.get("/", (req, res) => {
  res.send("Hello welcome to Note Api 🚀.");
});

// get all notes buy using "/notes Route":

app.get("/notes", (req, res) => {
  res.json(notes);
});

// get all single note buy using "/notes/:id Route":

app.get("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id); // convert the id from string to num which comes from server/url-Link what user entered

  const note = notes.find((note) => note.id === id); // find in all notes(id) if the note (id) i want is Availabile

  if (!note) {
    // if not found send this status code to user
    return res.status(404).json({
      message: "Note not found",
    });

    res.json(note); // send the founded note to user through json.
  }
});

// creating new route for post req(adding new note):

app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  // Validation
  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required",
    });
  }

  const newNote = {
    id: notes.length + 1,
    title,
    content,
  };
  notes.push(newNote);

  res.status(201).json(newNote);
});

// now new route updating the notes / note :

app.put("/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  const { title, content } = req.body;

  const note = notes.find((note) => note.id === id);

  if (!note) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required",
    });
  }

  note.title = title;
  note.content = content;

  res.json(note);
});

// now a route for deletionn of note:

app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  const idx = notes.findIndex((note) => note.id === id);

  if (idx === -1) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  notes.splice(idx, 1);
  res.json({
    message: "Note deleted successfully",
  });
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
