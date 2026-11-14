import Book from "../models/book.model.js";

const create = async (req, res) => {
  try {
    const existingBook = await Book.findOne({ isbn: req.body.isbn });

    if (existingBook) {
      return res.status(400).json({ error: "Book with this ISBN already exists" });
    }

    const book = new Book({
      title: req.body.title,
      author: req.body.author,
      category: req.body.category,
      isbn: req.body.isbn,
      status: req.body.status || "Available",
      owner: req.auth._id,
    });

    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const list = async (req, res) => {
  try {
    const books = await Book.find().populate("owner", "name email");
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const read = async (req, res) => {
  try {
    const book = await Book.findById(req.params.bookId).populate(
      "owner",
      "name email"
    );

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.status(200).json(book);
  } catch (err) {
    res.status(400).json({ error: "Invalid book ID" });
  }
};

const update = async (req, res) => {
  try {
    const book = await Book.findById(req.params.bookId);

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    if (book.owner.toString() !== req.auth._id.toString()) {
      return res.status(403).json({ error: "User is not authorized" });
    }

    if (req.body.title !== undefined) book.title = req.body.title;
    if (req.body.author !== undefined) book.author = req.body.author;
    if (req.body.category !== undefined) book.category = req.body.category;
    if (req.body.isbn !== undefined) book.isbn = req.body.isbn;
    if (req.body.status !== undefined) book.status = req.body.status;

    await book.save();

    res.status(200).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const book = await Book.findById(req.params.bookId);

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    if (book.owner.toString() !== req.auth._id.toString()) {
      return res.status(403).json({ error: "User is not authorized" });
    }

    await book.deleteOne();

    res.status(200).json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: "Invalid book ID" });
  }
};

export default {
  create,
  list,
  read,
  update,
  remove,
};