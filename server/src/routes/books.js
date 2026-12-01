import { Router } from "express";
import Book from "../models/Book.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { search = "", genre = "", location = "" } = req.query;
    const filter = { available: true };
    if (genre) filter.genre = genre;
    if (location) filter.location = { $regex: location, $options: "i" };
    if (search) filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { author: { $regex: search, $options: "i" } },
      { genre: { $regex: search, $options: "i" } }
    ];
    const books = await Book.find(filter).populate("owner", "name location").sort({ createdAt: -1 });
    res.json({ books });
  } catch { res.status(500).json({ message: "Could not load books" }); }
});

router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate("owner", "name location bio");
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json({ book });
  } catch { res.status(400).json({ message: "Invalid book ID" }); }
});

router.post("/", protect, async (req, res) => {
  try {
    const { title, author, genre, condition, description, imageUrl, location } = req.body;
    if (!title || !author) return res.status(400).json({ message: "Title and author are required" });
    const book = await Book.create({ title, author, genre, condition, description, imageUrl, location, owner: req.user._id });
    res.status(201).json({ book });
  } catch { res.status(400).json({ message: "Could not create book listing" }); }
});

router.put("/:id", protect, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (!book.owner.equals(req.user._id)) return res.status(403).json({ message: "Not your listing" });
    const fields = ["title", "author", "genre", "condition", "description", "imageUrl", "location", "available"];
    fields.forEach((field) => { if (req.body[field] !== undefined) book[field] = req.body[field]; });
    await book.save();
    res.json({ book });
  } catch { res.status(400).json({ message: "Could not update listing" }); }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (!book.owner.equals(req.user._id)) return res.status(403).json({ message: "Not your listing" });
    await book.deleteOne();
    res.json({ message: "Book removed" });
  } catch { res.status(400).json({ message: "Could not delete listing" }); }
});

export default router;
