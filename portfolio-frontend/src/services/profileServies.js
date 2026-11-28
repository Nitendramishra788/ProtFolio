import axios from "axios";

import axiosInstance from "../config/axiosInstance";


export const getProfile = async ()=>{
    const response = await axiosInstance.get("/profile");
    return response.data;
};

