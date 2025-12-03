import { createSlice } from "@reduxjs/toolkit";

const initialState={
    isLoggedIn: false, 
    user: null,
    token:null
}
const authSlice=createSlice({
    name:'auth',
    initialState:initialState,
    reducers:{
        login:(state,action)=>{
            state.isLoggedIn=true;
            state.user=action.payload;
        },
        setToken:(state,action)=>{
            state.isLoggedIn=true;
            state.token=action.payload;
        },
        logout:(state,action)=>{
            state.isLoggedIn=false;
            state.user=null;
        }
    }
})

export const {login,logout,setToken}=authSlice.actions
export default  authSlice.reducer




