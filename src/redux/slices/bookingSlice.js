import { createSlice } from "@reduxjs/toolkit";

const bookingSlice = createSlice({
    name: "booking",

    initialState: {
        selectedSeats: [],
        allBookings: []
    },

    reducers: {

        selectSeat: (state, action) => {

            if (state.selectedSeats.includes(action.payload)) {
                state.selectedSeats = state.selectedSeats.filter(
                    seat => seat !== action.payload
                );
            } else {
                state.selectedSeats.push(action.payload);
            }

        },

        addBooking: (state, action) => {
            state.allBookings.push(action.payload);
            state.selectedSeats = [];
        },

        removeBooking: (state, action) => {
            state.allBookings = state.allBookings.filter(
                item => item.id !== action.payload
            );
        }

    }
});


export const { selectSeat, addBooking, removeBooking } = bookingSlice.actions;
export default bookingSlice.reducer;