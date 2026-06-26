import axios from "axios";
import { get } from "node:http";

export const rcommendCatTool = async (
  apartmentFriendly: boolean,
  kidFriendly: boolean,
) => {

 const res = await axios.post("http://localhost:3000/api/cats/recommended",{
    apartmentFriendly,kidFriendly
 })
  
 return res.data;
 

};



 export const getAllTheCat =async()=>{
    const res  = await axios.get("http://localhost:3000/api/cats/")
    return res.data

}



console.error("tiny cat running.......")
