import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: JSON.parse(localStorage.getItem('user')) || null,
  permisos: [],
  isAuthenticated: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
        state.user = action.payload
        localStorage.setItem('user', JSON.stringify(action.payload));
        state.permisos = action.payload.permisos;
        state.isAuthenticated = true
    },
    logout: (state) => {
        state.user = null;
        localStorage.removeItem('user');
        state.permisos = [];
        state.isAuthenticated = false
    },
  },
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer
