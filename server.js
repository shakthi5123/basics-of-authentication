import express from "express"

const app = express()
const port = 3000

app.use(express.json())

// Temporary fake "database"
let users = []

// Home route
app.get("/", (req, res) => {
    res.send("Server is running...... ")
})

//Add a Signup Route (No password hashing yet, keep it simple)
app.post("/signup", (req, res) => {
    const { email, password } = req.body

    // Save user in "fake database"
    users.push({ email, password })

    res.status(201).json({message: "User created", users})
})


//Add a Login Route (Check credentials)
app.post("/login", (req, res) => {
    const { email , password } = req.body

    const user = users.find(u => u.email === email && u.password === password)

    if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({ message: "Login successful!" });

})



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})