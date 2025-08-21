// lets do the same we did in server.js but now we hash the password 

import express from "express"
import bcrypt from "bcrypt"

const app = express()
const port = 3000

app.use(express.json())

// Temporary fake "database"
let users = []

app.get("/", (req, res) => {
    res.send("Server is running...... ")
})

// SIGNUP - hash password before saving
app.post("/signup", async(req ,res) => {
    const { username , password } = req.body

    // generate salt + hash password
    const hashedPassword = await bcrypt.hash(password, 10)
    users.push({ username, password: hashedPassword})

    res.status(201).json({ message: "User created!", users });
})

// LOGIN - compare hashed password
app.post("/login", async(req, res) => {

    const { username , password } = req.body

    const user = users.find(u => u.username === username)
    if(!user) return res.status(401).json({ message: "Invalid username or password" });

    // compare entered password with stored hash
    const isMatch = await bcrypt.compare(password, user.password)

     if (!isMatch) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  res.json({ message: "Login successful!" });

})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})