const express = require("express")

const PORT = 8080

const app = express()

app.get("/api/health", (req, res) => {
    res.send("happy monday - it is alive!")
})

app.listen(PORT, () => {
    console.log("server is running")
})