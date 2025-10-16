import React from 'react'
import Stack from '@mui/material/Stack'
import { Box } from '@mui/material'
import Steps from './Steps'
import Preview from './Preview'
import  { useState } from "react";


function Form() {

  const[resumeData,setResumeData]=useState(
    {
      personalDetails:{
        fullName:"",
        jobTitle:"",
        location:"",
        
      },
      contactDetails:{
        email:"",
        phoneNumber:"",
        github:"",
        linkedIn:"",
        portfolio:""

      },
      educationDetails:{
        course:"",
        college:"",
        university:"",
        passout:"",

      },
      workExperience:{
        jobTitle:"",
        company:"",
        location:"",
        duration:""
      },
      skills:[],
      summary:""
    }
  )
  const[isFinished,setIsFinished]=useState(false)
  ////state for storing  id of created resume
  const[resumeId,setResumeId]=useState("")
 return (
  <div>
    {isFinished ? (
      <Stack
        direction="row"
        sx={{
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Preview resumeData={resumeData} setResumeData={setResumeData} resumeId={resumeId} setResumeId={setResumeId} />
        </Box>
      </Stack>
    ) : (
      <div>
        <Stack
          direction="row"
          sx={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box sx={{ flexShrink: 0 }}>
            <Steps
              resumeData={resumeData}
              setResumeData={setResumeData}
              setIsFinished={setIsFinished}
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Preview resumeData={resumeData} setResumeData={setResumeData} />
          </Box>
        </Stack>
      </div>
    )}
  </div>
);
}


export default Form
