import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllMovies } from "../redux/slices/movieSlice";
import Header from "../Components/Header";
import MovieCard from "../Components/MovieCard";
import { FaForward } from "react-icons/fa";
import { FaBackward } from "react-icons/fa";

function Home() {
  const { loading, allMovies, error } = useSelector(state => state.movieReducer);
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);

  const limit = 4;
  const start = (page - 1) * limit;
  const end = start + limit;
  const displayMovies = allMovies.slice(start, end);

  useEffect(() => {
    dispatch(getAllMovies());
  }, [dispatch]);

  return (
    <>
      <Header insideproduct  />
      <div className="container" style={{ marginTop: "100px" }}>
        <div className="bg-dark text-white text-center p-5 rounded mb-5">
          <h1 className="fw-bold text-danger">Welcome to CineBook </h1>
          <p className="lead">  Book your favourite movies and enjoy the big screen experience. </p>
        </div>
        
        <h2 className="fw-bold mb-4">Explore Movies</h2>
        {loading ?
          <h4 className="text-center">Loading Movies...</h4>
          :
          error ?
            <h4 className="text-center text-danger">{error}</h4>
            :
            <>
              <div className="row g-4">
                {displayMovies.map(movie => (
                  <div className="col-12 col-sm-6 col-lg-3" key={movie.id}>
                    <MovieCard movie={movie} />
                  </div>

                ))}

              </div>

              {/* Pagination */}
              <div className="text-center mt-5 mb-4">
                <button className="btn btn-dark me-2" disabled={page === 1} onClick={() => setPage(page - 1)}>
                  <FaBackward />
                </button>

                <button className="btn btn-dark" disabled={end >= allMovies.length} onClick={() => setPage(page + 1)} >
                  <FaForward />
                </button>
              </div>
            </>
        }
      </div>

    </>

  );

}

export default Home;

