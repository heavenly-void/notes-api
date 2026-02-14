import fs from "fs"
import path from "path"

const notesPath = path.join(import.meta.dirname, "../data/notes.json")

export function readNotes() {
  const data = fs.readFileSync(notesPath)
  return JSON.parse(data)
}

export function writeNotes(notes) {
  fs.writeFileSync(notesPath, JSON.stringify(notes, null, 2))
}


