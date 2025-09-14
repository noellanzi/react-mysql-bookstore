import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Add = () => {
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    description: "",
    year: null,
    cover: "",
  });

  const handleChange = (e) => {
    setBook((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleClick = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/books", book);
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="form-container">
      <form className="form" onSubmit={handleClick}>
        <h1>Add New Book</h1>
        <input
          type="text"
          name="title"
          placeholder="title"
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          placeholder="description"
          onChange={handleChange}
        />
        <input
          type="number"
          name="year"
          placeholder="year"
          onChange={handleChange}
        />
        <input
          type="text"
          name="cover"
          placeholder="cover"
          onChange={handleChange}
        />
        <button>Add</button>
      </form>
    </div>
  );
};

export default Add;
