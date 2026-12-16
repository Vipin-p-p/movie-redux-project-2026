import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Header from "../Components/Header";
import { selectSeat, addBooking } from "../redux/slices/bookingSlice";
import Swal from "sweetalert2";

function SeatSelection() {

    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { allMovies } = useSelector(state => state.movieReducer);
    const { selectedSeats } = useSelector(state => state.bookingReducer);
    const movie = allMovies.find(item => item.id == id);
    const [customerName, setCustomerName] = useState("");
    const [email, setEmail] = useState("");

    const price = 150;
    const seats = Array.from({ length: 20 }, (_, index) => index + 1);
    const handleBooking = () => {

        if (!customerName || !email || selectedSeats.length === 0) {
            Swal.fire("Warning", "Enter your details and select seats", "warning");
            return;

        }

        const booking = {
            id: Date.now(),
            movieName: movie.title,
            customerName,
            email,
            seats: [...selectedSeats],
            totalPrice: selectedSeats.length * price

        };

        dispatch(addBooking(booking));
        Swal.fire("Success", "Your demo booking is confirmed!", "success");
        navigate("/my-bookings");

    };

    if (!movie) {
        return <div className="container mt-5">Movie not found. Go back and select a movie.</div>;

    }

    return (

        <>
            <Header />
            <div className="container my-5 pt-5">
                <h2 className="text-center fw-bold mb-4">Select Your Seats</h2>
                <h4 className="text-center mb-4">{movie.title}</h4>
                <div className="bg-dark text-white text-center p-2 mb-4 rounded"> SCREEN</div>
                <div className="row g-3 justify-content-center">
                    {
                    seats.map(seat => (
                        <div className="col-2 col-md-1" key={seat}>
                            <button
                                onClick={() => dispatch(selectSeat(seat))}
                                className={`btn w-100 ${selectedSeats.includes(seat) ? "btn-success" : "btn-outline-secondary"}`}>
                                {seat}
                            </button>
                        </div>
                    ))}

                </div>
                <div className="text-center mt-4">
                    <h5>Ticket Price: ₹{price}</h5>
                    <h5>Selected Seats: {selectedSeats.length}</h5>
                    <h4 className="text-success">
                        Total: ₹{selectedSeats.length * price}
                    </h4>
                </div>
                <div className="col-md-6 mx-auto mt-4">
                    <input type="text"className="form-control mb-3"placeholder="Your Name"value={customerName}
                        onChange={e => setCustomerName(e.target.value)}/>

                    <input type="email"className="form-control mb-3"placeholder="Your Email"value={email}
                    onChange={e => setEmail(e.target.value)} />

                    <button onClick={handleBooking} className="btn btn-danger w-100">Confirm Booking</button></div>

            </div>

        </>

    );

}

export default SeatSelection;