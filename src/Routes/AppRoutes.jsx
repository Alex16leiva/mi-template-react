import React from 'react'
import { Route, Routes } from 'react-router-dom'
import PublicRoute from './PublicRoute'
import PrivateRoute from './PrivateRoute'
import { LoginPage } from '../pages/Login/LoginPage'
import { TemplateRouter } from '../pages/MainScreen/TemplateRouter'

export const AppRoutes = () => {
  return (
    <Routes>
        <Route path="/login" 
            element={
                <PublicRoute>
                    <LoginPage />
                </PublicRoute>
            } />

        <Route path="/*" 
            element={
                <PrivateRoute>
                    <TemplateRouter />
                </PrivateRoute>
            } />
    </Routes>
  )
}
