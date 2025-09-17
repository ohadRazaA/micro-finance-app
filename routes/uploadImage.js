import express from "express"
import { uploadImageController } from "../controllers/imageController.js"
import { authMiddleware } from "../middlewares/auth.js"
import upload from "../middlewares/multer.js"

const uploadImage = express.Router()


uploadImage.post("/upload", [authMiddleware, upload.any("image")], uploadImageController)



export default uploadImage

