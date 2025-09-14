const express = require("express");
const router = express.Router();

// controller
const controller = require("../controllers/bookController");

// GET request
router.route("/books").get(controller.getBooks);

// POST request
router.route("/books").post(controller.addBook);

// PUT request
router.route("/books/:id").put(controller.updateBook);

// DELETE request
router.route("/books/:id").delete(controller.deleteBook);

module.exports = router;
