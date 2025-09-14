require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

const PORT = process.env.PORT || 8080;

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/", require("./routes/bookRoute"));

app.listen(PORT, () => console.log(`Server connected on port ${PORT}.`));
