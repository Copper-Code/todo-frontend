import axios from "axios";
// const ENDPOINT = "http://localhost:5000/api/todo";

//เขียนเพิ่มตอน deploy
const API_URL = import.meta.env.VITE_API_URL;

const ENDPOINT = `${API_URL}/api/todo`;

export const getData = async()=>
    await axios.get(ENDPOINT);

export const createData= async(data)=>
    await axios.post(ENDPOINT,data);
 

export const removeData = async(id)=>
    await axios.delete(ENDPOINT+"/"+id);

export const updateData = async(id,data)=>
    await axios.put(ENDPOINT+"/"+id,data)


