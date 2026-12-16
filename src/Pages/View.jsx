import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Button from "react-bootstrap/Button";
import Header from "../Components/Header";
import { addToWishlist } from "../redux/slices/wishlistSlice";
import Swal from "sweetalert2";

function View() {
    const { id } = useParams();
    const { allMovies } = useSelector(state => state.movieReducer);
    const userWishlist = useSelector(state => state.WishlistReducer);
    const [movie, setMovie] = useState({});
    const dispatch = useDispatch();

    useEffect(() => {
        setMovie(allMovies.find(item => item.id == id) || {});
    }, [id, allMovies]);

    const handleWishlist = () => {
        const existingItem = userWishlist.find(item => item.id == movie.id);
        if (existingItem) {
            Swal.fire("Sorry", "Movie already in wishlist", "error");
        } else {
            dispatch(addToWishlist(movie));
            Swal.fire("Success", "Movie added to wishlist", "success");

        }

    };

    if (!movie.id) {
        return (

            <>
                <Header />
                <div className="container text-center" style={{ marginTop: "120px" }}>
                    <h3>Movie not found. Please return to the home page.</h3>
                    <Link to={"/" }className="btn btn-primary">Back Home</Link>
                </div>
            </>

        );

    }

    return (

        <>
            <Header />
            <div className="container my-5 pt-5">
                <div className="row align-items-center g-4">
                    <div className="col-lg-5 text-center">
                        <img
                            src={movie.posterURL || movie.posterUrl || movie.image}
                            className="img-fluid rounded shadow"
                            style={{ maxHeight: "500px" }}
                            alt={movie.title}
                        />

                    </div>
                    <div className="col-lg-7">
                        <h1 className="fw-bold">{movie.title}</h1>
                        <p className="mt-4"> Enjoy watching {movie.title} on the big screen with CineBook.</p>
                        <Button variant="danger" onClick={handleWishlist} className="me-3">Add to Wishlist</Button>
                        <Link to={`/seats/${movie.id}`} className="btn btn-success">Book Tickets</Link>
                    </div>
                </div>
            </div>
        </>

    );

}

export default View;