import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { apiRequest } from "../../api/apiClient"

const initialState = {
    comments: [],
    status: 'waiting',
    error: null,
}

export const fetchCommentsByDestination = createAsyncThunk(
    'comments/fetchByDestination',
    async (destinationId, { rejectWithValue }) => {
        try {
            return await apiRequest(`/comments/by-destination.php?destination_id=${destinationId}`)
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const addComment = createAsyncThunk(
    'comments/addComment',
    async (formData, { rejectWithValue }) => {
        try {
            return await apiRequest('/comments/store.php', {
                method: 'POST',
                body: JSON.stringify(formData),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const deleteComment = createAsyncThunk(
    'comments/deleteComment',
    async (id, { rejectWithValue }) => {
        try {
            return await apiRequest('/comments/delete.php', {
                method: 'POST',
                body: JSON.stringify({ id }),
            })
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const commentsSlice = createSlice({
    name: 'comments',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCommentsByDestination.pending, (state) => {
                state.status = 'pending'
                state.error = null
            })
            .addCase(fetchCommentsByDestination.fulfilled, (state, action) => {
                state.status = 'success'
                state.comments = action.payload
            })
            .addCase(fetchCommentsByDestination.rejected, (state, action) => {
                state.status = 'error'
                state.error = action.payload
            })

            .addCase(addComment.pending, (state) => {
                state.status = 'pending'
                state.error = null
            })
            .addCase(addComment.fulfilled, (state, action) => {
                state.status = 'success'
                state.comments.push(action.payload)
            })
            .addCase(addComment.rejected, (state, action) => {
                state.status = 'error'
                state.error = action.payload
            })

            .addCase(deleteComment.pending, (state) => {
                state.status = 'pending'
                state.error = null
            })
            .addCase(deleteComment.fulfilled, (state, action) => {
                state.status = 'success'
                state.comments = state.comments.filter((c) => c.id !== action.meta.arg)
            })
            .addCase(deleteComment.rejected, (state, action) => {
                state.status = 'error'
                state.error = action.payload
            })
    }
})

export default commentsSlice.reducer
