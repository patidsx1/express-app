import axios from "axios";
import { store } from "../../app/store";
const api_url = 'http://localhost:8000/api/'



const axiosInstance=axios.create({
      baseURL: api_url,
})
axiosInstance.interceptors.request.use(config=>{
    const state=store.getState();
    const token=state.auth.token;
    if(token)
    {
        config.headers={
            Authorization:`Bearer ${token}`
        }
    }       
    return config;
})

export const  fetchAllUsersApi=async () => {
   
    try {
        const users = await axiosInstance.get(api_url + 'getUsers')
        return users.data;
    }    
    catch(err) {
        throw new Error('users fetch failed')
    }
}

export const createUserApi=async (data) => {
    try {
        const user = await axiosInstance.post(api_url + 'addUser',data)
        return user.data;
    }    
    catch(err) {
        throw new Error('users creation failed')
    }
}
export const updateUserApi=async (id,data) => {
    try {
        const user = await axiosInstance.put(api_url + 'updateUser/'+id,data)
        return user.data;
    }    
    catch(err) {
        throw new Error('users update failed')
    }
}
export const deleteUserApi=async (id) => {
    try {
        const user = await axiosInstance.delete(api_url + 'deleteUser/'+undefined)
        return user.data;
    }    
    catch(err) {
        throw new Error('users deletion failed')
    }
}




