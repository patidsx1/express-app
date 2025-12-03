import React from 'react'
import { useDispatch } from 'react-redux'
import { NavLink, useNavigate } from 'react-router-dom'
import { logout } from '../features/auth/authSlice'

const Navbar = () => {

    const dispatch =useDispatch()
    const navigate=useNavigate()

    const handleLogout=()=>{
        dispatch( logout())
        navigate('/login')
    } 

    return (
        <nav>         
            <NavLink to="/dashboard">Dashboard</NavLink> {" "}
            <NavLink to="/users">Users</NavLink> {" "}
            <button onClick={handleLogout}>Logout</button>
        </nav>
    )
}

export default Navbar