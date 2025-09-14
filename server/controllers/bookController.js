const db = require("../helpers/db");

// connect to mySQL database
db.connect();

// get all books from the database
const getBooks = (req, res) => {
  db.query(`SELECT * FROM books`, (err, result) => {
    if (err) {
      res.status(400).json(err);
    } else {
      res.status(200).send(result);
    }
  });
};

// add a book into the database
const addBook = (req, res) => {
  const { title, description, year, cover } = req.body;

  db.query(
    `INSERT INTO books (title, description, cover, year) VALUE ('${title}', '${description}', '${cover}', '${year}')`,
    (err, result) => {
      if (err) {
        res.status(400).json(err);
      } else {
        res.status(200).send(result.rows);
      }
    }
  );
};

// update a book from the database
const updateBook = (req, res) => {
  const q =
    "UPDATE books SET `title` = ?, `description` = ?, `year` = ?, `cover` = ? WHERE id = ?";

  const values = [
    req.body.title,
    req.body.description,
    req.body.year,
    req.body.cover,
  ];

  db.query(q, [...values, req.params.id], (err, data) => {
    if (err) {
      return res.json(err);
    }

    return res
      .status(200)
      .json(`${req.body.title} has been updated successfully.`);
  });
};

// delete a book from the database
const deleteBook = (req, res) => {
  db.query(`DELETE FROM books WHERE id = ${req.params.id}`, (err, result) => {
    if (err) {
      res.status(400).json(err);
    } else {
      res
        .status(200)
        .json(`Book ${req.params.id} has been deleted from database.`);
    }
  });
};

module.exports = {
  getBooks,
  addBook,
  updateBook,
  deleteBook,
};
