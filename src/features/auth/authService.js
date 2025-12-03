import axios from "axios"
const api_url='http://localhost:8000/api/'


export const loginApi=async (username)=>{
    try{
        const user=await axios.post(api_url+'login',{name:username})
        return user.data;
    }  
   catch(err){
    throw new Error('loginn failed')
   }
}