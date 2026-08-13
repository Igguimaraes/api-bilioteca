import express, { Router } from "express";
import {
  createAuthor,
  getAuthorById,
  getAuthor,
  deleteAuthor,
  authorUpdate,
} from "../controllers/authController.js";
import { validationAuthor } from "../middlewares/validation.js";

const router = express.Router();

router.get("/authors", getAuthor);
router.get("/authors/:id", getAuthorById);
router.post("/authors", validationAuthor, createAuthor);
router.put("/authors/:id", validationAuthor, authorUpdate);
router.delete("/authors/:id", deleteAuthor);

export default router;
