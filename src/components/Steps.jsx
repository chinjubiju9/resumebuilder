import React from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { useState } from "react";
import { addResumeAPI } from '../services/allAPIs';
import Swal from 'sweetalert2';




const steps = ['Basic Information', 'Contact Details', 'Education details', 'Work Experience', 'Skills', 'Review & Submit'];
function Steps({ resumeData, setResumeData, setIsFinished }) {
  console.log(resumeData);

  ////destructure resumedata
  const { personalDetails, contactDetails, educationDetails, workExperience, skills, summary } = resumeData

  /////to  hold data from the inputbox
  const [userSkills, setUserSkills] = useState("")
  const suggestions = ['react', 'Angular', 'Node', 'Express', 'MongoDB']

  const addSkill = (skill) => {
    console.log(skill);
    // console.log(userSkills);
    if (resumeData.skills.includes(skill)) {
      alert("skills already added")
    }
    else {
      ///new skill added to the array
      setResumeData(data => ({ ...data, skills: [...data.skills, skill] }))
    }

  }


  const handleDeleteSkill = (index) => {
  const updatedSkills = resumeData.skills.filter((_, i) => i !== index);
  setResumeData({ ...resumeData, skills: updatedSkills });
};

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());


  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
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
                value={resumeData.personalDetails.fullName}
                onChange={e => setResumeData({
                  ...resumeData,
                  personalDetails: {
                    ...resumeData.personalDetails,
                    fullName: e.target.value
                  }
                })}
                label="Full Name"
                variant="outlined"
              />
              <br />

              <TextField
                value={resumeData.personalDetails.jobTitle}
                onChange={e => setResumeData({
                  ...resumeData,
                  personalDetails: {
                    ...resumeData.personalDetails,
                    jobTitle: e.target.value
                  }
                })}
                label="Job Title"
                variant="outlined"
              />
              <br />

              <TextField
                value={resumeData.personalDetails.location}
                onChange={e => setResumeData({
                  ...resumeData,
                  personalDetails: {
                    ...resumeData.personalDetails,
                    location: e.target.value
                  }
                })}
                label="Location"
                variant="outlined"
              />
              <br />
            </Box>
          </div>
        );

      case 1:
        return (
          <div>
            <h3 className='text-center'>Contact Details</h3>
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
                value={resumeData.contactDetails.email}
                onChange={e => setResumeData({
                  ...resumeData,
                  contactDetails: {
                    ...resumeData.contactDetails,
                    email: e.target.value
                  }
                })}
                label="Email"
                variant="outlined"
              />
              <br />

              <TextField
                value={resumeData.contactDetails.phoneNumber}
                onChange={e => setResumeData({
                  ...resumeData,
                  contactDetails: {
                    ...resumeData.contactDetails,
                    phoneNumber: e.target.value
                  }
                })}
                label="Phone Number"
                variant="outlined"
              />
              <br />

              <TextField
                value={resumeData.contactDetails.github}
                onChange={e => setResumeData({
                  ...resumeData,
                  contactDetails: {
                    ...resumeData.contactDetails,
                    github: e.target.value
                  }
                })}
                label="Github"
                variant="outlined"
              />
              <br />

              <TextField
                value={resumeData.contactDetails.linkedIn}
                onChange={e => setResumeData({
                  ...resumeData,
                  contactDetails: {
                    ...resumeData.contactDetails,
                    linkedIn: e.target.value
                  }
                })}
                label="LinkedIn"
                variant="outlined"
              />
              <br />

              <TextField
                value={resumeData.contactDetails.portfolio}
                onChange={e => setResumeData({
                  ...resumeData,
                  contactDetails: {
                    ...resumeData.contactDetails,
                    portfolio: e.target.value
                  }
                })}
                label="Portfolio"
                variant="outlined"
              />
              <br />
            </Box>
          </div>
        );

      case 2:
        return (
          <div>
            <h3 className='text-center'>Education Details</h3>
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
                value={resumeData.educationDetails.course}
                onChange={e => setResumeData({
                  ...resumeData,
                  educationDetails: {
                    ...resumeData.educationDetails,
                    course: e.target.value
                  }
                })}
                label="Course Name"
                variant="outlined"
              />
              <br />

              <TextField
                value={resumeData.educationDetails.college}
                onChange={e => setResumeData({
                  ...resumeData,
                  educationDetails: {
                    ...resumeData.educationDetails,
                    college: e.target.value
                  }
                })}
                label="College Name"
                variant="outlined"
              />
              <br />

              <TextField
                value={resumeData.educationDetails.university}
                onChange={e => setResumeData({
                  ...resumeData,
                  educationDetails: {
                    ...resumeData.educationDetails,
                    university: e.target.value
                  }
                })}
                label="University"
                variant="outlined"
              />
              <br />

              <TextField
                value={resumeData.educationDetails.passout}
                onChange={e => setResumeData({
                  ...resumeData,
                  educationDetails: {
                    ...resumeData.educationDetails,
                    passout: e.target.value
                  }
                })}
                label="Year of Passout"
                variant="outlined"
              />
              <br />
            </Box>
          </div>
        );

      case 3:
        return (
          <div>
            <h3 className='text-center'>Professional Details</h3>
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
                value={resumeData.workExperience.jobTitle}
                onChange={e => setResumeData({
                  ...resumeData,
                  workExperience: {
                    ...resumeData.workExperience,
                    jobTitle: e.target.value
                  }
                })}
                label="Job or Internship"
                variant="outlined"
              />
              <br />

              <TextField
                value={resumeData.workExperience.company}
                onChange={e => setResumeData({
                  ...resumeData,
                  workExperience: {
                    ...resumeData.workExperience,
                    company: e.target.value
                  }
                })}
                label="Company Name"
                variant="outlined"
              />
              <br />

              <TextField
                value={resumeData.workExperience.location}
                onChange={e => setResumeData({
                  ...resumeData,
                  workExperience: {
                    ...resumeData.workExperience,
                    location: e.target.value
                  }
                })}
                label="Location"
                variant="outlined"
              />
              <br />

              <TextField
                value={resumeData.workExperience.duration}
                onChange={e => setResumeData({
                  ...resumeData,
                  workExperience: {
                    ...resumeData.workExperience,
                    duration: e.target.value
                  }
                })}
                label="Duration"
                variant="outlined"
              />
              <br />
            </Box>
          </div>
        );

      case 4: return (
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
              <Button onClick={() => addSkill(userSkills)} variant="contained">Add</Button>
            </Stack>


          </Box>
          <Box sx={{ '& > :not(style)': { m: 1, width: '45ch', height: 'auto' } }} display={'flex'}
            flexDirection={'column'}
            alignItems={'center'}
          >
            <h4>Suggestions:</h4>
            <Stack
              spacing={1}
              direction="row"
              display="flex"
              justifyContent="space-around"
              width="100%"
              flexWrap="wrap"
            >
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

           <Stack>
  <Typography variant='h5'>Added Skills</Typography>

  {
    skills.length > 0 ?
      skills.map((item, index) => (
        <Stack direction="row" alignItems="center" spacing={1} key={index}>
          <Button
            variant="outlined"
            className="mb-3"
          >
            {item}
          </Button>

          <Button
            variant="contained"
            color="error"
            size="small"
            onClick={() => handleDeleteSkill(index)}
          >
            Delete
          </Button>
        </Stack>
      ))
      : ""
  }
</Stack>

          </Box>
        </div>
      )
      case 5:
        return (
          <div>
            <h3 className='text-center'>Professional Summary</h3>
            <TextField
              label="Professional Summary"
              multiline
              rows={7}

              value={resumeData.summary}
              onChange={e => setResumeData({
                ...resumeData,
                summary: e.target.value
              })}
              sx={{ '& > :not(style)': { m: 1, width: '80ch' } }}
              variant="outlined"
            />
          </div>
        );

      default: return null
    }
  }


  const handleAddResume = async () => {
    // ✅ Basic validation (you can expand this)
    const { personalDetails, contactDetails, educationDetails, skills, summary } = resumeData;

    if (
      !personalDetails.fullName ||
      !contactDetails.email ||
      !educationDetails.course ||
      skills.length === 0 ||
      !summary
    ) {
      Swal.fire({
        icon: 'warning',
        title: 'Incomplete Information',
        text: 'Please fill all required fields before submitting!',
      });
      return;
    }

    try {
      const response = await addResumeAPI(resumeData);
      console.log(response);

      // ✅ Success popup
      Swal.fire({
        icon: 'success',
        title: 'Resume Added Successfully!',
        text: 'Your resume has been saved.',
        showConfirmButton: true,
      });
      setIsFinished(true)

      // Optional: reset after success
      setActiveStep(0);
    } catch (err) {
      console.log('error', err);


      Swal.fire({
        icon: 'error',
        title: 'Something went wrong!',
        text: 'Please try again later.',
      });
    }
  };

  return (
    <div>
      <Box sx={{ width: '700px', mt: '90px ' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) {
              labelProps.optional = (
                <Typography variant="caption">Optional</Typography>
              );
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            <Box>
              {renderStepContent(activeStep)}
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}

              {activeStep === steps.length - 1 ?
                <Button onClick={handleAddResume}>Finish
                </Button>
                :
                <Button onClick={handleNext}>Next
                </Button>
              }

            </Box>
          </React.Fragment>
        )}
      </Box>
    </div>
  )
}

export default Steps
