import { configureStore } from "@reduxjs/toolkit";
import movieSlice from "./slices/movieSlice";
import wishlistSlice from "./slices/wishlistSlice";
import bookingSlice from "./slices/bookingSlice";

const cartStore = configureStore({

    reducer: {

        movieReducer: movieSlice,
        WishlistReducer: wishlistSlice,
        bookingReducer: bookingSlice

    }

});

export default cartStore;

