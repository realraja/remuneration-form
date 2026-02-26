import { URL } from "@/constants/localConst";
import axios from "axios";



export const userTryCatch = (apiFunc) => async (...args) => {
    try {
        const response = await apiFunc(...args);
        return response; 
    } catch (error) {
        // Log the full error for developers in non-production environments
        console.log("API Error Context:", error.response || error);

        const errorData = {
            success: false,
            message: error.response?.data?.message || error.message || "An unexpected error occurred",
            status: error.response?.status || 500,
            data: error.response?.data?.data || null
        };

        // Throwing the object allows your UI (like React Hot Toast) 
        // to catch it in a .catch() block or a try-catch in the component.
        throw errorData; 
    }
};



export const createRemuneration = userTryCatch(async(userData={})=>{
    const {data} = await axios.post(`${URL}/remuneration/create`,userData, 
      { withCredentials: true });
    return data;
})



export const getSingleRemuneration = userTryCatch(async(id)=>{
    const {data} = await axios.get(`${URL}/remuneration/single/${id}`, 
      { withCredentials: true });
    return data;
})


export const getAllRemuneration = userTryCatch(async(id)=>{
    const {data} = await axios.get(`${URL}/remuneration/all`, 
      { withCredentials: true });
    return data;
})


export const deleteRemuneration = userTryCatch(async(id)=>{
    const {data} = await axios.delete(`${URL}/remuneration/delete/${id}`, 
      { withCredentials: true });
    return data;
})


export const updateRemuneration = userTryCatch(async(userData={},id)=>{
    const {data} = await axios.put(`${URL}/remuneration/update/${id}`,userData, 
      { withCredentials: true });
    return data;
})