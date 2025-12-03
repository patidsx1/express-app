import { createSlice } from "@reduxjs/toolkit";
const initialState={
    users:[],
    loading:false
}

const userSlice=createSlice({
    name:'users',
    initialState:initialState,
    reducers:{
        setAllUsers:(state,action)=>{
            state.users=action.payload;
        },

        addUser:(state,action)=>{
            state.users=[...state.users,action.payload]

        },
        updateUser:(state,action)=>{
            state.users=state.users.map(u=>u._id===action.payload._id ? action.payload:u)
        },
        deleteUser:(state,action)=>{
            state.users=state.users.filter(u=>u._id !== action.payload._id)
        },
        setloading:(state,action)=>{
            state.loading=action.payload;

        }
    }
})

export const {setAllUsers,addUser,updateUser,deleteUser,setloading}=userSlice.actions;
export default userSlice.reducer;