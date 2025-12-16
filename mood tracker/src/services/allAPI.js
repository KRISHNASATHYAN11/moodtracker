import { BaseUrl } from "./BaseUrl";
import commonApi from "./commonApi";

export const createMood = async(reqBody)=>{
    return await commonApi('post',`${BaseUrl}/mood`,reqBody)
}


export const getMood = async()=>{
    return await commonApi("get",`${BaseUrl}/mood`)
}

export const deleteMood = async(id)=>{
    return await commonApi ('delete',`${BaseUrl}/mood/${id}`)
}