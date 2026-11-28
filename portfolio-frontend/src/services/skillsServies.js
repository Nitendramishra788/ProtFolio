import axiosInstance from "../config/axiosInstance";

export const getSkills = async()=>{
    const response = await axiosInstance.get("/skills");

    return response.data;
};