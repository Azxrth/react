import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { apiRequest } from "../../api/apiClient"

const initialState = {
    favorites: [],
    status: 'waiting',
    error: null,
}

export const fetchFavorites = createAsyncThunk(
    'favorites/fetchFavorites',
    async (_, { rejectWithValue }) => {
        try {
            return await apiRequest('/favorites/index.php')
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const addFavorite = createAsyncThunk(
    'favorites/addFavorite',
    async (destination, { rejectWithValue }) => {
        try {
            return await apiRequest('/favorites/store.php', {
                method: 'POST',
                body: JSON.stringify({
                    destinationId: destination.id,
                    title: destination.name,
                    image: destination.image,
                }),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const removeFavorite = createAsyncThunk(
    'favorites/removeFavorite',
    async (destinationId, { rejectWithValue }) => {
        try {
            return await apiRequest('/favorites/delete.php', {
                method: 'POST',
                body: JSON.stringify({ destinationId }),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchFavorites.fulfilled, (state, action) => {
                state.favorites = action.payload
            })
            .addCase(addFavorite.fulfilled, (state, action) => {
                state.favorites.push(action.payload)
            })
            .addCase(removeFavorite.fulfilled, (state, action) => {
                state.favorites = state.favorites.filter(
                    (f) => f.destination_id !== action.meta.arg
                )
            })
    }
})

export default favoritesSlice.reducer
