import express from "express"
import cors from "cors"
import { connectDB } from "./db.js"
import authRoutes from "./routes/auth.js"

const app = express()

// Middleware
app.use(express.json())
app.use(cors({ origin: "http://localhost:3000", credentials: true }))

// Connexion BDD
connectDB()

// Routes
app.use("/api", authRoutes)

// Lancer serveur
app.listen(5000, () => console.log("🚀 Serveur backend sur http://localhost:5000"))
