import React, { useEffect, useState } from 'react'
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import { MdEdit } from "react-icons/md";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { maxHeight } from '@mui/system';
import { getAResumeHistoryAPI } from '../services/allAPIs';
import { updateResumeAPI } from '../services/allAPIs';
import Swal from 'sweetalert2';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: '80vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};


function Edit({ resumeId, resumeData, setResumeData }) {

  console.log(resumeId, resumeData);
  // const [resumeHistory, setResumeHistory] = useState({})
  const [resumeHistory, setResumeHistory] = useState({
  personalDetails: {},
  contactDetails: {},
  educationDetails: {},
  workExperience: {},
  skills: [],        // ✅ ensures you can use .map() and .includes()
  summary: ""
});

  const { personalDetails, contactDetails, educationDetails, workExperience, skills, summary } = resumeData
    const [userSkills, setUserSkills] = useState("")
    console.log(userSkills);
    
  
    const suggestions = ['react', 'Angular', 'Node', 'Express', 'MongoDB']

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const getAResume = async (resumeId) => {
    const response = await getAResumeHistoryAPI(resumeId)
    console.log(response);
    setResumeHistory(response?.data)

  }
console.log(resumeHistory);


  const addSkill = (skill) => {
    console.log(skill);
    // console.log(userSkills);
    if (resumeHistory.skills.includes(skill)) {
      alert("skills already added")
    }
    else {
      ///new skill added to the array
      setResumeHistory(({...resumeHistory,skills:[...resumeHistory.skills,skill]}))
    }

  }


  const updateResume = async () => {
  try {
    const result = await updateResumeAPI(resumeId, resumeHistory);

    // Check if the response status is OK
    if (result.status === 200) {
      console.log(result);
      setResumeData(result?.data)
      handleClose()

      // ✅ Success popup
      Swal.fire({
        icon: "success",
        title: "Resume Updated Successfully!",
        text: "Your resume has been updated.",
        showConfirmButton: true,
      });
    } else {
      console.error("Update failed:", result);
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Something went wrong while updating your resume.",
      });
    }
  } catch (error) {
    console.error("Error:", error);
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Something went wrong. Please try again later.",
    });
  }
};



  useEffect(() => { getAResume(resumeId) }, [resumeId])
  return (
    <div>

      <Tooltip title="Edit">
        <Button onClick={handleOpen} className='fs-2 clr'>
          <MdEdit />
        </Button>

      </Tooltip>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Update Your Resume
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3 className='text-center'>Personal Details</h3>
              <Box
                component="form"
                sx={{ '& > :not(style)': { m: 1, width: '45ch', height: 'auto' } }}
                noValidate
                autoComplete="off"
                display={'flex'}
                flexDirection={'column'}
                alignItems={'center'}
              >
                <TextField
                  id="outlined-basic"
                  label="Full Name"
                  variant="outlined"
                  value={resumeHistory?.personalDetails?.fullName}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      personalDetails: {
                        ...resumeHistory.personalDetails,
                        fullName: e.target.value
                      }
                    })
                  }
                /><br />
                <TextField
                  id="outlined-basic"
                  label="Job Title"
                  variant="outlined"
                  value={resumeHistory?.personalDetails?.jobTitle}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      personalDetails: {
                        ...resumeHistory.personalDetails,
                        jobTitle: e.target.value
                      }
                    })
                  }
                /><br />
                <TextField
                  id="outlined-basic"
                  label="Location"
                  variant="outlined"
                  value={resumeHistory?.personalDetails?.location}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      personalDetails: {
                        ...resumeHistory.personalDetails,
                        location: e.target.value
                      }
                    })
                  }
                /><br />
              </Box>

            </div>
            <div>
              <h3 className='text-center'>Contact details</h3>
              <Box
                component="form"
                sx={{ '& > :not(style)': { m: 1, width: '45ch', height: 'auto' } }}
                noValidate
                autoComplete="off"
                display={'flex'}
                flexDirection={'column'}
                alignItems={'center'}
              >
                <TextField
                  id="outlined-basic"
                  label="Email"
                  variant="outlined"
                  value={resumeHistory?.contactDetails?.email}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      contactDetails: {
                        ...resumeHistory.contactDetails,
                        email: e.target.value
                      }
                    })
                  }
                /><br />
                <TextField
                  id="outlined-basic"
                  label="Phone Number"
                  variant="outlined"
                  value={resumeHistory?.contactDetails?.phoneNumber}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      contactDetails: {
                        ...resumeHistory.contactDetails,
                        phoneNumber: e.target.value
                      }
                    })
                  }
                /><br />
                <TextField
                  id="outlined-basic"
                  label="Github"
                  variant="outlined"
                  value={resumeHistory?.contactDetails?.github}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      contactDetails: {
                        ...resumeHistory.contactDetails,
                        github: e.target.value
                      }
                    })
                  }
                /><br />
                <TextField
                  id="outlined-basic"
                  label="LinkedIn"
                  variant="outlined"
                  value={resumeHistory?.contactDetails?.linkedIn}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      contactDetails: {
                        ...resumeHistory.contactDetails,
                        linkedIn: e.target.value
                      }
                    })
                  }
                /><br />
                <TextField
                  id="outlined-basic"
                  label="Portfolio"
                  variant="outlined"
                  value={resumeHistory?.contactDetails?.portfolio}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      contactDetails: {
                        ...resumeHistory.contactDetails,
                        portfolio: e.target.value
                      }
                    })
                  }
                /><br />
              </Box>
            </div>

            <div>
              <h3 className='text-center'>Education details</h3>
              <Box
                component="form"
                sx={{ '& > :not(style)': { m: 1, width: '45ch', height: 'auto' } }}
                noValidate
                autoComplete="off"
                display={'flex'}
                flexDirection={'column'}
                alignItems={'center'}
              >
                <TextField
                  id="outlined-basic"
                  label="Course Name"
                  variant="outlined"
                  value={resumeHistory?.educationDetails?.course}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      educationDetails: {
                        ...resumeHistory.educationDetails,
                        course: e.target.value
                      }
                    })
                  }
                /><br />
                <TextField
                  id="outlined-basic"
                  label="College Name"
                  variant="outlined"
                  value={resumeHistory?.educationDetails?.college}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      educationDetails: {
                        ...resumeHistory.educationDetails,
                        college: e.target.value
                      }
                    })
                  }
                /><br />
                <TextField
                  id="outlined-basic"
                  label="University"
                  variant="outlined"
                  value={resumeHistory?.educationDetails?.university}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      educationDetails: {
                        ...resumeHistory.educationDetails,
                        university: e.target.value
                      }
                    })
                  }
                /><br />
                <TextField
                  id="outlined-basic"
                  label="Year of Passout"
                  variant="outlined"
                  value={resumeHistory?.educationDetails?.passout}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      educationDetails: {
                        ...resumeHistory.educationDetails,
                        passout: e.target.value
                      }
                    })
                  }
                /><br />
              </Box>
            </div>

            <div>
              <h3 className='text-center'>Professional details</h3>
              <Box
                component="form"
                sx={{ '& > :not(style)': { m: 1, width: '45ch', height: 'auto' } }}
                noValidate
                autoComplete="off"
                display={'flex'}
                flexDirection={'column'}
                alignItems={'center'}
              >
                <TextField
                  id="outlined-basic"
                  label="Job or Internship"
                  variant="outlined"
                  value={resumeHistory?.workExperience?.jobTitle}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      workExperience: {
                        ...resumeHistory.workExperience,
                        jobTitle: e.target.value
                      }
                    })
                  }
                /><br />
                <TextField
                  id="outlined-basic"
                  label="Company Name"
                  variant="outlined"
                  value={resumeHistory?.workExperience?.company}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      workExperience: {
                        ...resumeHistory.workExperience,
                        company: e.target.value
                      }
                    })
                  }
                /><br />
                <TextField
                  id="outlined-basic"
                  label="Location"
                  variant="outlined"
                  value={resumeHistory?.workExperience?.location}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      workExperience: {
                        ...resumeHistory.workExperience,
                        location: e.target.value
                      }
                    })
                  }
                /><br />
                <TextField
                  id="outlined-basic"
                  label="Duration"
                  variant="outlined"
                  value={resumeHistory?.workExperience?.duration}
                  onChange={e =>
                    setResumeHistory({
                      ...resumeHistory,
                      workExperience: {
                        ...resumeHistory.workExperience,
                        duration: e.target.value
                      }
                    })
                  }
                /><br />
              </Box>

</div>
            
            <div>
              <h3 className='text-center'> Skills</h3>
              <Box
                component="form"
                sx={{ '& > :not(style)': { m: 1, width: '45ch', height: 'auto' } }}
                noValidate
                autoComplete="off"
                display={'flex'}
                flexDirection={'column'}
                alignItems={'center'}
              >
                <TextField onChange={e => setUserSkills(e.target.value)} id="outlined-basic" label="Add Skills" variant="outlined" /><br />
                <Stack spacing={2} direction="column">
                  
                  <Button  onClick={() => addSkill(userSkills)}  variant="contained">Add</Button>
                </Stack>


              </Box>
              <Box sx={{ '& > :not(style)': { m: 1, width: '45ch', height: 'auto' } }} display={'flex'}
                flexDirection={'column'}
                alignItems={'center'}
              >
                <h4 className='text-center'> Suggestions:</h4>
                <Stack spacing={1} direction="row" display={'flex'} justifyContent={'space-around'} width={'100px'} flexWrap={'wrap'}>
                  {suggestions.length > 0 ? (
                suggestions.map((item, index) => (
                  <Button
                    key={index}
                    variant="outlined"
                    className="mb-3"
                    onClick={() => addSkill(item)} // ✅ call addSkill with the item
                  >
                    {item}
                  </Button>
                ))
              ) : (
                <Typography variant="body2">No suggestions available</Typography>
              )}
                </Stack>
                {/* {----} */}


                <Stack>
  <Typography variant='h5' className="text-center mb-2">
    Added Skills
  </Typography>

  {resumeHistory?.skills?.length > 0 ? (
    <Stack spacing={1} direction="row" flexWrap="wrap" justifyContent="center">
      {resumeHistory.skills.map((item, index) => (
        <Box
          key={index}
          sx={{
            display: "flex",
            alignItems: "center",
            border: "1px solid #ccc",
            borderRadius: "20px",
            padding: "5px 10px",
            margin: "5px",
            backgroundColor: "#f8f8f8",
          }}
        >
          <Typography variant="body1" sx={{ marginRight: "8px" }}>
            {item}
          </Typography>

          {/* ❌ Delete Button */}
          <Button
            variant="contained"
            color="error"
            size="small"
            onClick={() => {
              const updatedSkills = resumeHistory.skills.filter(
                (_, i) => i !== index
              );
              setResumeHistory({ ...resumeHistory, skills: updatedSkills });
            }}
          >
            Delete
          </Button>
        </Box>
      ))}
    </Stack>
  ) : (
    <Typography variant="body2" className="text-center">
      No skills added yet
    </Typography>
  )}
</Stack>

              </Box>
            </div> 
            <div>
              <h3 className='text-center'>Proffessional Summary</h3>
              <TextField
                id="outlined-multiline-static"
                label="Proffessional Summary"
                multiline
                rows={7}
                value={resumeHistory?.summary}
                onChange={e => setResumeHistory({
                ...resumeHistory,
                summary: e.target.value
              })}
                defaultValue="A Full Stack Developer is a versatile software professional skilled in designing, developing, and deploying end-to-end web applications. They work across both the front-end (client side) and back-end (server side) layers, integrating user-friendly interfaces with robust server logic and database systems. Proficient in technologies such as HTML, CSS, JavaScript, React, Node.js, Express, and databases like MySQL/MongoDB, full stack developers bridge the gap between design and functionality. Their role includes building responsive UIs, developing scalable APIs, managing data storage, and ensuring application performance, security, and maintainability. "
                sx={{ '& > :not(style)': { m: 1, width: '80ch' } }}

              />


            </div>
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
              <Button
                variant="contained"
                onClick={updateResume}
                sx={{ backgroundColor: "blue" }}
              >
                Update
              </Button>
            </Box>
          </Typography>

        </Box>
      </Modal>

    </div>
  )
}

export default Edit
