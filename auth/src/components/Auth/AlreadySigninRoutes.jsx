import React from 'react'
import useAuth from '../../hooks/useAuth'
import { Navigate } from 'react-router-dom';

const AlreadySigninRoutes = ({children}) => {
    const{token} = useAuth();
  return (
    <>
      {!token ?children : <Navigate to='/'/>}


      
    </>
  )
}

export default AlreadySigninRoutes

