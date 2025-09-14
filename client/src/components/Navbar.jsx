import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <div className="logo">Book Shop</div>
      <div className="add-btn">
        <button onClick={() => navigate("/add")}>Add Book</button>
      </div>
    </div>
  );
};

export default Navbar;
