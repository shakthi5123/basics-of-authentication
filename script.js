import bcrypt from "bcrypt"

const password = "shakthi123"

const run = async () => {
    const hashed = await bcrypt.hash(password, 12)
    console.log("Hashed password:", hashed)

    console.log("Corrected password", await bcrypt.compare("shakthi13", hashed))
    console.log("Wrong password:", await bcrypt.compare("wrongPass", hashed))
}

run()