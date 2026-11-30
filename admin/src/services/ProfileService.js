import axios from "axios";
const API = "https://protfolio-ci33.onrender.com/api/profile";


export const getProfile = async ()=>{
    const token = localStorage.getItem("token");

    const {data} = await axios.get(
            API
    );

    return data.profile;
};

