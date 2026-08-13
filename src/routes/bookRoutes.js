import { Router } from "express";
import {
  bookDelete,
  createBook,
  getBookById,
  getBooks,
  updateBook,
} from "../controllers/bookController.js";

const router = Router();

router.get("/book", getBooks);
router.get("/book/:id", getBookById);
router.post("/book", createBook);
router.delete("/book/:id", bookDelete);
router.put("/book/:id", updateBook);

export default router;
