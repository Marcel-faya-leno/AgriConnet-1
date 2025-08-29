import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { User } from "../models/User.js"

const router = express.Router()

// Inscription
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = new User({ email, password: hashedPassword })
    await user.save()
    res.json({ message: "Utilisateur créé avec succès" })
  } catch (err) {
    res.status(400).json({ error: "Erreur lors de l'inscription" })
  }
})

// Connexion
router.post("/login", async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })
  if (!user) return res.status(401).json({ error: "Utilisateur non trouvé" })

  const validPassword = await bcrypt.compare(password, user.password)
  if (!validPassword) return res.status(401).json({ error: "Mot de passe incorrect" })

  const token = jwt.sign({ userId: user._id }, "secretkey", { expiresIn: "1h" })
  res.json({ token })
})

export default router
