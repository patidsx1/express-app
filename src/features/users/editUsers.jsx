import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import {  useParams } from 'react-router-dom'
import { updateUserApi } from './userService'
import { updateUser } from './userSlice'
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Navbar from '../../components/Navbar'
const EditUsers = () => {

 const {id}=useParams()
 const [name,setName]=useState('')
 const dispatch = useDispatch();
 const navigate = useNavigate();
    const {users}=useSelector(state=>state.users)
 const user = users.find((u) => u._id=== id);

 useEffect(() => {
    if (user) setName(user.name);
  }, [user]);


 const handleSubmit=async (e)=>{
    e.preventDefault();
    try {
      
        const {data} = await updateUserApi(id,{...user,name:name});
        dispatch(updateUser(data))
        navigate("/users");
    }
    catch (err) {
        console.log("Update failed:", err);
    }

 }


   
  if (!user) return <p>User not found</p>;

 
  return (

    <div>
        <Navbar/>
        <h4>Edit User:{id}</h4>
        <form onSubmit={handleSubmit}>
            <input value={name} placeholder='user name' onChange={(e)=>setName(e.target.value)}/>
            <br/>
            <button type="submit">Save </button>
        </form>
    </div>
  )
}

export default EditUsers