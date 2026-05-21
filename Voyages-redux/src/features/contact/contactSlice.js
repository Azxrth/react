 import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
  import { apiRequest } from "../../api/apiClient"

  const initialState = {
      contacts: [],
      status: 'waiting',
      error: null,
  }

  // Envoyer un message de contact
  export const sendContact = createAsyncThunk(
      'contact/sendContact',
      async (formData, { rejectWithValue }) => {
          try {
              return await apiRequest('/contact/store.php', {
                  method: 'POST',
                  body: JSON.stringify(formData),
              })
          } catch (error) {
              return rejectWithValue(error.message)
          }
      }
  )

  // Récupérer tous les contacts (admin)
  export const fetchContacts = createAsyncThunk(
      'contact/fetchContacts',
      async (_, { rejectWithValue }) => {
          try {
              return await apiRequest('/contact/index.php')
          } catch (error) {
              return rejectWithValue(error.message)
          }
      }
  )

  const contactSlice = createSlice({
      name: 'contact',
      initialState,
      reducers: {},
      extraReducers: (builder) => {
          builder
              .addCase(sendContact.pending, (state) => {
                  state.status = 'pending'
                  state.error = null
              })
              .addCase(sendContact.fulfilled, (state) => {
                  state.status = 'success'
              })
              .addCase(sendContact.rejected, (state, action) => {
                  state.status = 'error'
                  state.error = action.payload
              })
              .addCase(fetchContacts.pending, (state) => {
                  state.status = 'pending'
                  state.error = null
              })
              .addCase(fetchContacts.fulfilled, (state, action) => {
                  state.status = 'success'
                  state.contacts = action.payload
              })
              .addCase(fetchContacts.rejected, (state, action) => {
                  state.status = 'error'
                  state.error = action.payload
              })
      }
  })

  export default contactSlice.reducer