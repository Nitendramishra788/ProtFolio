
import axiosInstance from "../config/axiosInstance";

export const sendMSG = async (formData) => {
  const response = await axiosInstance.post("/messages", formData);

  return response.data;
};
