require("dotenv").config()
const express = require("express")
const path = require("path")

const router = require("./src/routes/router")
const { title } = require("process")

const app = express()
const PORT = 3000

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "src", "views"))
app.use(express.static(path.join(__dirname, "public")))

app.use("/", router)

app.use((req, res, next) => {
    return res.status(404).send("мамка му")
})

app.use((err, req, res, next) => {
    res.status(500).send("Ябълки")
})

app.listen(PORT, () => {
    console.log(`Сървърът работи: http://localhost:${PORT}`)
})