import mongoose from "mongoose"

export async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/authdb")
    console.log("✅ MongoDB connecté")
  } catch (err) {
    console.error("❌ Erreur connexion MongoDB:", err)
    process.exit(1)
  }
}
