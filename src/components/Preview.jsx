import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { IoMdDownload } from "react-icons/io";
import { FaHistory } from "react-icons/fa";
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Edit from "./Edit";
import { FaPhone } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { MdLocationPin } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { MdDatasetLinked } from "react-icons/md";
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { addHistoryAPI } from '../services/allAPIs';





function Preview({ resumeData, setResumeData, resumeId, setResumeId }) {
  console.log(resumeData);

  const { personalDetails, contactDetails, educationDetails, workExperience, skills, summary } = resumeData

  ///pdf download

  const handleDownload = async () => {
    ////get an element
    const input = document.getElementById("result")
    console.log(input);
    /////2convert as canvas
    const canvas = await html2canvas(input, { scale: 2 })
    console.log(canvas); /// it return promise=>thats why we use async await

    ///3  convert canvas into imageurl
    const imgUrl = canvas.toDataURL('image/png')
    console.log(imgUrl);

    ////4    generate PDF

    const pdf = new jsPDF('p', 'mm', 'a4')
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width


    ////image to pdf
    // get current date and time before saving
    const current = new Date()
    const formatedDateTime = `${current.toLocaleDateString()}, ${current.toLocaleTimeString()}`

    console.log(formatedDateTime)

    // Add image and save PDF
    pdf.addImage(imgUrl, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('resume.pdf')


    try {
      const response = await addHistoryAPI({ ...resumeData, formatedDateTime, imgUrl })
      console.log(response);
      setResumeId(response?.data?.id)
      console.log(resumeId);


    }
    catch (err) {
      console.log("error" + err);


    }

  }
  return (
    <div>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: "20px", padding: "20px" }}>
        <Tooltip title="Download">
          <Button onClick={handleDownload} className='fs-2 clr'>
            <IoMdDownload />
          </Button>
        </Tooltip>
        <Edit resumeId={resumeId} resumeData={resumeData} setResumeData={setResumeData} />

        <Tooltip title="History">
          <Link href="/history" underline="none">
            <Button className="fs-2 clr">
              <FaHistory />
            </Button>
          </Link>
        </Tooltip>

      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          p: 2,
          height: 'auto',
          margin: '60px'
        }}
      >
        <Paper id="result"
          elevation={3}
          sx={{
            width: '400px',
            p: 2,
          }}
        >
          {/* Resume content starts here */}
          <Box sx={{ textAlign: 'center', my: 2 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              {personalDetails.fullName != "" ? personalDetails.fullName : "FullName"}
            </Typography>
            <Divider></Divider>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {personalDetails.jobTitle != "" ? personalDetails.jobTitle : " jobTitle"}
            </Typography>

            <Box display="flex" justifyContent="space-evenly">
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {contactDetails.phoneNumber != "" ? <span><FaPhone />{contactDetails.phoneNumber}</span> : <FaPhone />}
                |    {contactDetails.email != "" ? <span><MdEmail />{contactDetails.email} </span> : <MdEmail />} |     {personalDetails.location != "" ? <span><MdLocationPin /> {personalDetails.location} </span> : <MdLocationPin />}
              </Typography>
            </Box>

            <Box sx={{ mt: 1 }}>
              <Link href="#" sx={{ mr: 1 }}>  {contactDetails.github != "" ? <span><FaGithub />
                {contactDetails.github}  </span> : <FaGithub />}</Link>
              <Link href="#" sx={{ mx: 1 }}> {contactDetails.linkedIn != "" ? <span><FaLinkedin />

                {contactDetails.linkedIn}  </span> : <FaLinkedin />}</Link>
              <Link href="#"> {contactDetails.portfolio != "" ? <span><MdDatasetLinked /> {contactDetails.portfolio}</span> : <MdDatasetLinked />}</Link>
            </Box>
          </Box>
          <Divider />

          <Box sx={{ my: 2 }}>
            <Typography variant="h6" component="h2" sx={{ textAlign: 'center', mb: 1 }}>
              Summary
            </Typography>
            <Divider />
            <Typography variant="body2" sx={{ mt: 1 }}>
              {summary != "" ? summary : " Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda numquam, asperiores molestias neque corrupti impedit debitis optio accusantium enim, et veniam ipsam accusamus minus eveniet aperiam ullam, quaerat quasi recusandae."}
            </Typography>
          </Box>
          <Divider />

          <Box sx={{ my: 2, textAlign: 'center' }}>
            <Typography variant="h6" component="h2" sx={{ textAlign: 'center', mb: 1 }}>
              Education
            </Typography>
            <Divider />
            <Typography variant="body1" sx={{ mt: 1, fontWeight: 'bold' }}>
              {educationDetails.course != "" ? educationDetails.course : " course"}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {educationDetails.college != "" ? educationDetails.college : " college"} | {educationDetails.university != "" ? educationDetails.university : " university"} | {educationDetails.passout != "" ? educationDetails.passout : "YEAR"}
            </Typography>
          </Box>
          <Divider />

          <Box sx={{ my: 2, textAlign: 'center' }}>
            <Typography variant="h6" component="h2" sx={{ textAlign: 'center', mb: 1 }}>
              Professional Experience
            </Typography>
            <Divider />
            <Typography variant="body1" sx={{ mt: 1, fontWeight: 'bold' }}>
              {workExperience.jobTitle != "" ? workExperience.jobTitle : "  jobTitle"}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {workExperience.company != "" ? workExperience.company : "   company"}|  {workExperience.location != "" ? workExperience.location : "  location"} |   {workExperience.duration != "" ? workExperience.duration : "   duration"}
            </Typography>
          </Box>
          <Divider />

          <Divider sx={{ marginTop: '20px' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Skills
            </Typography>
          </Divider>

          <Typography
            variant="body1"
            sx={{
              display: 'flex',
              justifyContent: 'space-evenly',
              alignContent: 'center',
              flexWrap: 'wrap'
            }}
          >
            <div className="row">
              {skills.length > 0 ? (
                skills.map((item, index) => (
                  <div className="col" key={index}>
                    <Button variant="outlined" className="mb-3">
                      {item}
                    </Button>
                  </div>
                ))
              ) : (
                "Not yet added..!"
              )}
            </div>
          </Typography>

          {/* Resume content ends here */}
        </Paper>
      </Box>
    </div>
  )
}

export default Preview