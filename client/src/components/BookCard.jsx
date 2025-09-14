import { Link } from "react-router-dom";
import axios from "axios";

const BookCard = ({ id, title, description, year, cover }) => {
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/books/${id}`);
      window.location.reload();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="card">
      <div className="card-image">
        <img src={cover} alt={title} />
      </div>
      <div className="card-layout">
        <div className="card-content">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <div className="card-bottom">
          <div className="card-year">Year: {year}</div>
          <div className="buttons">
            <button>
              <Link to={`/edit/${id}`}>Edit</Link>
            </button>
            <button onClick={() => handleDelete(id)}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
