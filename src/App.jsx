import React from 'react'
import { Toaster } from 'sonner'
import { AppRoutes } from './Routes/AppRoutes'
import LoadingOverlay from './components/Controls/WaitControl/LoadingOverlay'

export const App = () => {
  return (
    <div className="App">
      <Toaster position="top-right" richColors closeButton />
      <LoadingOverlay />
      <AppRoutes />
    </div>
  )
}

export default App