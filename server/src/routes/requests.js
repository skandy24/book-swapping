import { Router } from "express";
import SwapRequest from "../models/SwapRequest.js";
import Book from "../models/Book.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);

router.post("/", async (req, res) => {
  try {
    const { bookId, message = "" } = req.body;
    const book = await Book.findById(bookId);
    if (!book || !book.available) return res.status(404).json({ message: "Book is unavailable" });
    if (book.owner.equals(req.user._id)) return res.status(400).json({ message: "You cannot request your own book" });
    const existing = await SwapRequest.findOne({ book: bookId, requester: req.user._id, status: "pending" });
    if (existing) return res.status(409).json({ message: "You already have a pending request" });
    const request = await SwapRequest.create({ book: bookId, requester: req.user._id, owner: book.owner, message });
    res.status(201).json({ request });
  } catch { res.status(400).json({ message: "Could not send swap request" }); }
});

router.get("/mine", async (req, res) => {
  try {
    const sent = await SwapRequest.find({ requester: req.user._id }).populate("book").populate("owner", "name email").sort({ createdAt: -1 });
    const received = await SwapRequest.find({ owner: req.user._id }).populate("book").populate("requester", "name email").sort({ createdAt: -1 });
    res.json({ sent, received });
  } catch { res.status(500).json({ message: "Could not load requests" }); }
});

router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["accepted", "declined"].includes(status)) return res.status(400).json({ message: "Status must be accepted or declined" });
    const request = await SwapRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });
    if (!request.owner.equals(req.user._id)) return res.status(403).json({ message: "Only the book owner can respond" });
    if (request.status !== "pending") return res.status(400).json({ message: "Request has already been handled" });
    request.status = status;
    await request.save();
    if (status === "accepted") await Book.findByIdAndUpdate(request.book, { available: false });
    res.json({ request });
  } catch { res.status(400).json({ message: "Could not update request" }); }
});
export default router;
