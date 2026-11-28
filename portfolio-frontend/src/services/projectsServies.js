import axiosInstance from "../config/axiosInstance";

export const getProjects = async()=>{

    const response = await axiosInstance.get("/projects");
    return response.data;
};