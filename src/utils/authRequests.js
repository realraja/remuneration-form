import { URL } from "@/constants/localConst";
import axios from "axios";



export const userTryCatch = (apiFunc) => async (data) => {
    try {
        const response = await apiFunc(data);
        return response; // Success!
    } catch (error) {
        // console.log("API Error:", error.message);
        
        // Construct a clean error object
        const errorData = {
            success: false,
            message: error.response?.data?.message || error.message || "An unknown error occurred",
            data: error.response?.data?.data || null
        };

        // Rejecting with the object is fine for toast notifications, 
        // but throwing an actual Error is cleaner for debugging.
        throw errorData; 
    }
};

export const CheckUser = userTryCatch(async()=>{
    const {data} = await axios.get(`${URL}/auth/is-user`, 
      { withCredentials: true });
    return data;
})

export const LoginUser = userTryCatch(async(userData={})=>{
    const {data} = await axios.post(`${URL}/auth/login`,userData, 
      { withCredentials: true });
    return data;
})

export const logoutUser = userTryCatch(async()=>{
    const {data} = await axios.get(`${URL}/auth/logout`,
      { withCredentials: true });
    return data;
})



export const GetAllUsers = async()=>{
    const {data} = await axios.get(`${URL}/auth/get-all-users`, 
      { withCredentials: true });
    return data;
}

export const CreateUser = userTryCatch(async(userData={})=>{
    const {data} = await axios.post(`${URL}/auth/create-user`,userData, 
      { withCredentials: true });
    return data;
})

export const UpdateUser = userTryCatch(async(userData={})=>{
    const {data} = await axios.put(`${URL}/auth/update-user`,userData, 
      { withCredentials: true });
    return data;
})

export const ChangePassword = userTryCatch(async(userData={})=>{
    const {data} = await axios.post(`${URL}/auth/change-password`,userData, 
      { withCredentials: true });
    return data;
})

export const UpdateProfile = userTryCatch(async(userData={})=>{
    const {data} = await axios.put(`${URL}/auth/update-profile`,userData, 
      { withCredentials: true });
    return data;
})

export const UpdateProfileImage = userTryCatch(async(userData={})=>{
    const {data} = await axios.put(`${URL}/auth/update-image`,userData, 
      { withCredentials: true });
    return data;
})