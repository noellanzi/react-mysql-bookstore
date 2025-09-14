import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const Edit = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const bookId = location.pathname.split("/")[2];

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
      await axios.put(`http://localhost:8080/books/${bookId}`, book);
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="form-container">
      <form className="form" onSubmit={handleClick}>
        <h1>Edit Book</h1>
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
        <button>Edit</button>
      </form>
    </div>
  );
};

export default Edit;
