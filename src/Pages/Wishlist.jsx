import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Header from "../Components/Header";
import { removeWishlistItem } from "../redux/slices/wishlistSlice";

function Wishlist() {

  const userWishlist = useSelector(state => state.WishlistReducer);
  const dispatch = useDispatch();

  return (

    <>
      <Header />
      <div className="container my-5 pt-5">
        <h2 className="fw-bold text-danger mb-4">My Wishlist</h2>
        <div className="row g-4">
          {
            userWishlist.length > 0 ?
              userWishlist.map(movie => (
                <div className="col-12 col-sm-6 col-lg-3" key={movie.id}>
                  <div className="card shadow h-100">
                    <img src={movie.posterURL || movie.posterUrl || movie.image}
                      className="card-img-top"
                      style={{ height: "280px", objectFit: "cover" }}
                      alt={movie.title} />

                    <div className="card-body text-center">
                      <h5>{movie.title}</h5>
                      <button onClick={() => dispatch(removeWishlistItem(movie.id))}
                        className="btn btn-danger w-100">Remove</button>
                      <Link to={`/seats/${movie.id}`} className="btn btn-success w-100 mt-2">Book Tickets</Link>
                    </div>
                  </div>
                </div>
              ))
              :
              <div className="text-center">
                <h4>Your Wishlist is Empty</h4>
                <Link to={"/"} className="btn btn-primary mt-3">Explore Movies</Link>
              </div>
          }
        </div>
      </div>
    </>

  );

}

export default Wishlist;