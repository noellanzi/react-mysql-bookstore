import { useQuery } from "react-query";
import axios from "axios";

import BookCard from "./BookCard";

const Books = () => {
  const {
    data: books,
    isLoading,
    isError,
    error,
  } = useQuery("fetchAPI", () => axios("http://localhost:8080/books"));

  if (isError) return <h1>Error! {error.message}</h1>;
  if (isLoading) return <h1>Loading...</h1>;
  return (
    <div className="cards">
      {books.data.map((book) => (
        <BookCard
          key={book.id}
          id={book.id}
          title={book.title}
          description={book.description}
          year={book.year}
          cover={book.cover}
        />
      ))}
    </div>
  );
};

export default Books;
