import React from 'react'
import PropTypes from 'prop-types'
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const PublicRoute = ({ children }) => {
    const { isAuthenticated } = useSelector(state => state.auth);

    return (isAuthenticated)
        ? <Navigate to="/*" />
        : children
}

PublicRoute.propTypes = {
    children: PropTypes.node.isRequired
}

export default PublicRoute
