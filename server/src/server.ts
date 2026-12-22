import express from "express"
import dotenv from "dotenv"
import { connectToMongoDB } from "./config/db"

dotenv.config()
const app = express()

const PORT = process.env.PORT || 3001

connectToMongoDB()

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})