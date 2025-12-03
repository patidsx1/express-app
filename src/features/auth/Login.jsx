import React, { useState } from 'react'
import { loginApi } from './authService';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login, setToken } from './authSlice';

const Login = () => {
  const [userName,setUserName]=useState('');
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const dispatch=useDispatch();
  const navigate=useNavigate();
  const handleSubmit =async (e)=>{
     e.preventDefault()
     try{
        const {user,token} =await loginApi(userName) ;
        dispatch(login(user));
        dispatch(setToken(token));
        navigate('/dashboard')
     }
     
     catch(err){
          setError(err.message)
     }
      

  }
  return (
    <div style={{padding:20}}>
        <form onSubmit={handleSubmit}>
            <h3>Login</h3>
            <input type="text" placeholder="username" value={userName} onChange={(e)=>setUserName(e.target.value)} />
            <br/>
            <input type='text' placeholder='password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <br/>
            <button type="submit">login</button>
        </form>
         {error && <p style={{ color: "red" }}>{error}</p>}
    </div>

  )
}

export default Login