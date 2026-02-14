import express from "express"
import { createNote, deleteNote, getAllNotes, getNoteById, updateNote } from "../controller/notes.controller.js"
const router = express.Router()

router.get("/", getAllNotes)
router.post("/", createNote)
router.get("/:id", getNoteById)
router.delete("/:id", deleteNote)
router.patch("/:id", updateNote)

export default router


