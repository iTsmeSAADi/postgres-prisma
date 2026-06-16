const bookService = require("../services/book.service");

exports.addBook = async (req, res) => {
  const { title, author_id } = req.body;
  const published_at = new Date(req.body.published_at);
  try {
    const book = await bookService.addBook(title, published_at, author_id);
    res.status(201).json({ book });
  } catch (error) {
    console.log(`An error occured at addBook controller ${error}`);
    res.status(500).json(`An error occured at the addBook controller ${error}`);
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    const books = await bookService.getAllBooks();
    res.status(200).json({ books });
  } catch (error) {
    console.log(`An error occured at getAllBooks controller ${error}`);
    res.status(500).send(error);
  }
};

exports.getBookById = async (req, res) => {
  try {
    const book = await bookService.getBookById(parseInt(req?.params?.id));
    if (!book) {
      return res.status(404).json({ error: "Book not found!" });
    }
    res.status(200).json({ book });
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.updateBook = async (req, res) => {
  const { title } = req.body;
  try {
    const book = await bookService.updateBook(parseInt(req?.params?.id), title);
    if (!book) {
      return res
        .status(404)
        .json({ error: "An error occured while updating the book!" });
    }
    res.status(200).json({ book });
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await bookService.deleteBook(parseInt(req?.params?.id));
    if (!book) {
      return res.status(404).json({ error: "Book not found!" });
    }
    res.status(200).json({ book });
  } catch (error) {
    res.status(500).send(error);
  }
};

