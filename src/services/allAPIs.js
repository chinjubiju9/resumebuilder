import commonAPI from "./commonAPI"
import serverURL from "./serverURL"



////add resume to the server(/resumes) -post-reqBody-Its called by steps component

export const addResumeAPI=async(resumeData)=>{
    return await commonAPI ('POST',`${serverURL}/resumes`,resumeData)
}



////add resume to the server(/history) -post-reqBody-Its called by steps component

export const addHistoryAPI=async(resumeData)=>{
    return await commonAPI ('POST',`${serverURL}/history`,resumeData)
}


////add resume to the server(/history) -post-reqBody-Its called by steps component

export const getHistoryAPI=async()=>{
    return await commonAPI ('GET',`${serverURL}/history`,{})
}


////add resume to the server(/history) -post-reqBody-Its called by steps component

export const deleteHistoryAPI=async(id)=>{
    return await commonAPI ('DELETE',`${serverURL}/history/${id}`,{})
}



////get a particular  resume to the server(/history) -GET-Its called by history component

export const getAResumeHistoryAPI=async(id)=>{
    return await commonAPI ('GET',`${serverURL}/history/${id}`,{})
}

////update resume

export const updateResumeAPI=async(id,editData)=>{
    return await commonAPI ('PUT',`${serverURL}/history/${id}`,editData)
}


