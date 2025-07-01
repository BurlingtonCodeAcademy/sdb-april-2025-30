const express = require("express")
const { MongoClient } = require("mongodb")

const PORT = 8080
const URL = "mongodb://localhost:27017"

const app = express()
const client = new MongoClient(URL)

app.use(express.json())

async function dbConnect() {
    await client.connect()

    const db = await client.db("juneThirtieth")

    const collection = await db.collection("users")

    return collection
}

app.get("/api/health", async (req, res) => {
    try {
        res.send("happy monday - it is alive!")
    } catch (error) {
        console.error(error)
    }
})

// GET - /api/users - get all users
app.get("/api/users", async (req, res) => {
    try {
        // connect to the database
        const connect = await dbConnect()

        // .find()method 
        const userList = await connect.find({}).toArray()

        // if successful return status
        res.status(201).json({
            message: "users found!",
            userList
        })
    } catch (error) {
        console.error(error)
    }
})

// POST - /api/create - create a new user in the MongoDB instance
app.post("/api/create", async (req, res) => {
    try {
        // connect to the DB from above
        const connect = await dbConnect()

        // push the content of the body of the req into our dollection as a document
        const newItem = await connect.insertOne(req.body)

        // return status
        res.status(201).json({ message: "user create", newItem })
    } catch (error) {
        console.error(error)
    }
})

app.listen(PORT, () => {
    console.log("server is running")
})