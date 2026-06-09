import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../features/counter/counterSlice'
import authReducer from '../features/auth/authSlice'
import loadingReducer from '../components/Controls/WaitControl/loadingSlice'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer,
    loading: loadingReducer,
  },
})

export default store
