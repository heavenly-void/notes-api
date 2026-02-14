import { readNotes, writeNotes } from "../utils/fs.js"
import { v4 as uuidv4 } from "uuid"

export const getAllNotes = (req, res) => {
  try {
    const notes = readNotes()
    res.json(notes)
  } catch (error) {
    console.error(error)
  }
}

export const createNote = (req, res) => {
  try {
    const { title, content } = req.body

    if (!title || !content) {
      return res.status(400).json({ message: "title dan content wajib diisi" })
    }

    const newNote = {
      id: uuidv4(),
      title,
      content
    }

    const notes = readNotes()
    notes.push(newNote)
    writeNotes(notes)

    res.status(201).json({
      message: "success",
      data: newNote
    })
  } catch (error) {
    console.error(error)
  }
}

export const getNoteById = (req, res) => {
  const id = req.params.id
  const notes = readNotes()

  const note = notes.find(n => n.id == id)

  if (!note) {
    return res.status(404).json({ message: "Note tidak ditemukan" })
  }

  res.status(201).json({
    message: "success",
    data: note
  })
}

export const deleteNote = (req, res) => {
  try {
    const id = req.params.id
    const notes = readNotes()

    const note = notes.find(n => n.id == id)

    if (!note) {
      return res.status(404).json({ message: "Note tidak ditemukan" })
    }

    const filteredNotes = notes.filter(n => n.id !== id)

    writeNotes(filteredNotes)

    res.status(201).json({
      message: "success",
    })
  } catch (error) {
    console.erro(error)
  }
}

export const updateNote = (req, res) => {
  try {
    const id = req.params.id
    const notes = readNotes()
    const { title, content } = req.body


    if (title && typeof title !== "string") {
      return res.status(400).json({ message: "title wajib diisi" })
    }

    if (content && typeof content !== "string") {
      return res.status(400).json({ message: "content wajib diisi" })
    }

    const noteIndex = notes.findIndex(n => n.id === id)
    if (noteIndex === -1) {
      return res.status(404).json({ message: "note tidak ditemukan" })
    }

    if (title !== undefined) {
      notes[noteIndex].title = title
    }

    if (content !== undefined) {
      notes[noteIndex].content = content
    }

    writeNotes(notes)

    res.status(201).json({
      message: "success",
      data: notes[noteIndex]
    })
  } catch (error) {
    console.error(error)
  }
}
