import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { apiRequest } from "../../api/apiClient"

const initialState = {
    destinations: [],
    destination: null,
    status: 'waiting',
    error: null,
}

export const fetchDestinations = createAsyncThunk(
    'destinations/fetchDestinations',
    async (_, { rejectWithValue }) => {
        try {
            return await apiRequest('/destinations/index.php')
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const fetchDestinationBySlug = createAsyncThunk(
    'destinations/fetchDestinationBySlug',
    async (slug, { rejectWithValue }) => {
        try {
            return await apiRequest(`/destinations/show.php?slug=${slug}`)
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const createDestination = createAsyncThunk(
    'destinations/createDestination',
    async (formData, { rejectWithValue }) => {
        try {
            return await apiRequest('/destinations/store.php', {
                method: 'POST',
                body: JSON.stringify(formData),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const deleteDestination = createAsyncThunk(
    'destinations/deleteDestination',
    async (id, { rejectWithValue }) => {
        try {
            return await apiRequest('/destinations/delete.php', {
                method: 'POST',
                body: JSON.stringify({ id }),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const destinationsSlice = createSlice({
    name: 'destinations',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchDestinations.pending, (state) => {
                state.status = 'pending'
                state.error = null
            })
            .addCase(fetchDestinations.fulfilled, (state, action) => {
                state.status = 'success'
                state.destinations = action.payload
            })
            .addCase(fetchDestinations.rejected, (state, action) => {
                state.status = 'error'
                state.error = action.payload
            })

            .addCase(fetchDestinationBySlug.pending, (state) => {
                state.status = 'pending'
                state.destination = null
                state.error = null
            })
            .addCase(fetchDestinationBySlug.fulfilled, (state, action) => {
                state.status = 'success'
                state.destination = action.payload
            })
            .addCase(fetchDestinationBySlug.rejected, (state, action) => {
                state.status = 'error'
                state.error = action.payload
            })

            .addCase(createDestination.pending, (state) => {
                state.status = 'pending'
                state.error = null
            })
            .addCase(createDestination.fulfilled, (state, action) => {
                state.status = 'success'
                state.destinations.push(action.payload)
            })
            .addCase(createDestination.rejected, (state, action) => {
                state.status = 'error'
                state.error = action.payload
            })

            .addCase(deleteDestination.pending, (state) => {
                state.status = 'pending'
                state.error = null
            })
            .addCase(deleteDestination.fulfilled, (state, action) => {
                state.status = 'success'
                state.destinations = state.destinations.filter(
                    (d) => d.id !== action.meta.arg
                )
            })
            .addCase(deleteDestination.rejected, (state, action) => {
                state.status = 'error'
                state.error = action.payload
            })
    }
})

export default destinationsSlice.reducer
