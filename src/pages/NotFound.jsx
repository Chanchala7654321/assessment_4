import React from 'react'
import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate();
  return (
    <div>
        <h1 style={{ fontSize: '4rem', margin: '10px 0' }}>404</h1>
        <p>Page not found</p>
        <button onClick={() => navigate('/')}>Go back</button>
    </div>
  )
}

export default NotFound

