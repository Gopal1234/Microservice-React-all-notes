// UseEffectMovieDemo.jsx
import { useEffect, useState } from "react";

function MovieEffect() {
  const [movies, setMovies] = useState([]);
  

  // Initial load
  useEffect(() => {
    setMovies([
      { id: 1, name: "abc", showTime: "10:00 am", movieDate: new Date(), movieHall: "Marina mall", imgUrl: "/images/img1.jpg" },
      { id: 4, name: "xyz", showTime: "10:00 am", movieDate: new Date(), movieHall: "Marina mall", imgUrl: "/images/img2.jpg" },
      { id: 2, name: "pqr", showTime: "10:00 am", movieDate: new Date(), movieHall: "Marina mall", imgUrl: "/images/img3.jpg" }
    ]);
  }, []);

  // Show update message whenever movies change
  useEffect(() => {
    if (movies.length > 0) {
   console.log("added")
    }
  }, [movies]);

  return (
    <div>
      <table border="1" align="center">
        <caption>Movie Information</caption>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Show Time</th>
            <th>Date</th>
            <th>Hall</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movie) => (
            <tr key={movie.id}>
              <td>{movie.id}</td>
              <td>{movie.name}</td>
              <td>{movie.showTime}</td>
              <td>{movie.movieDate.toLocaleDateString()}</td>
              <td>{movie.movieHall}</td>
              <td>
                <img src={movie.imgUrl} alt={movie.name} width="80" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={() =>
          setMovies([
            ...movies,
            {
              id: movies.length + 1,
              name: "new",
              showTime: "11:00 am",
              movieDate: new Date(),
              movieHall: "City mall",
              imgUrl: "/images/img1.jpg"
            }
          ])
        }
      >
        ADD
      </button>

    </div>
  );
}

export default MovieEffect;
