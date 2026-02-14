import express from "express"
import dotenv from "dotenv"
import notesRouter from "./routes/notes.js"

const app = express()

dotenv.config()

const port = process.env.PORT || 3000

app.use(express.json())
app.use("/notes", notesRouter)

app.listen(port, "localhost", () => {
  console.log(`server is running in http://localhost:3000/`)
})
