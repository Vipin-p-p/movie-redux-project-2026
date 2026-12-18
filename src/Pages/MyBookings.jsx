import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "../Components/Header";
import { removeBooking } from "../redux/slices/bookingSlice";
function MyBookings() {

  const allBookings = useSelector(state => state.bookingReducer.allBookings);
  const dispatch = useDispatch();

  return (
    <>
      <Header />
      <div className="container my-5 pt-5">
        <h2 className="fw-bold mb-4">My Bookings</h2>
        
        {
          allBookings.length > 0 ?
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Movie</th>
                    <th>Name</th>
                    <th>Seats</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    allBookings.map((booking, index) => (
                      <tr key={booking.id}>
                        <td>{index + 1}</td>
                        <td>{booking.movieName}</td>
                        <td>{booking.customerName}</td>
                        <td>{booking.seats.join(", ")}</td>
                        <td>₹{booking.totalPrice}</td>
                        <td>
                          <button onClick={() => dispatch(removeBooking(booking.id))} className="btn btn-danger btn-sm">Cancel</button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            :
            <div className="text-center">
              <h4>No Bookings Yet</h4>
            </div>

        }

      </div>
    </>
  );

}

export default MyBookings;