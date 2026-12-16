import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getAllMovies = createAsyncThunk("movies/getAllMovies", async () => {
    const result = await axios.get("https://api.sampleapis.com/movies/action-adventure");

    return result.data;
});

const movieSlice = createSlice({
    name: "movies",

    initialState: {
        loading: true,
        allMovies: [],
        dummyAllMovies: [],
        error: ""
    },

    reducers: {
        searchMovie: (state, action) => {
            state.allMovies = state.dummyAllMovies.filter(item =>
                item.title?.toLowerCase().includes(action.payload.toLowerCase())
            );
        }
    },

    extraReducers: (builder) => {

        builder.addCase(getAllMovies.fulfilled, (state, action) => {
            state.loading = false;
            state.allMovies = action.payload;
            state.dummyAllMovies = action.payload;
            state.error = "";
        });

        builder.addCase(getAllMovies.pending, (state) => {
            state.loading = true;
            state.allMovies = [];
            state.dummyAllMovies = [];
            state.error = "";
        });

        builder.addCase(getAllMovies.rejected, (state) => {
            state.loading = false;
            state.allMovies = [];
            state.dummyAllMovies = [];
            state.error = "API call failed";
        });

    }
});

export const { searchMovie } = movieSlice.actions;

export default movieSlice.reducer;