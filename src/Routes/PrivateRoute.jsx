import React from 'react'
import PropTypes from 'prop-types'
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
    const { isAuthenticated } = useSelector(state => state.auth);
    const { pathname, search } = useLocation();

    const lastPath = pathname + search
    localStorage.setItem('lastPath', lastPath)

    return (isAuthenticated)
        ? children
        : <Navigate to="/login" />
}

PrivateRoute.propTypes = {
    children: PropTypes.node.isRequired
}

export default PrivateRoute
