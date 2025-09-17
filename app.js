import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import authRoutes from './routes/authRoutes.js'
import loanRoutes from './routes/loanRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import dbConnection from "./config/db.js";
import uploadImage from "./routes/uploadImage.js"

dotenv.config();

const app = express();

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())
dbConnection();
app.use("/api/auth", authRoutes);
app.use("/api/loans", loanRoutes);
app.use("/api/image", uploadImage);
app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => {
    res.send("SERVER UP")

})
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`server is running on port: ${PORT}`));