import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import titleimage from '../assets/images/image1.png'
import ProjectCard from '../components/ProjectCard'
import { Link, useNavigate } from 'react-router-dom'
import { getHomeProjectAPI } from '../services/allAPI'
import "../index.css";
function Home() {

  const [loggedIn,setLoggedIn]=useState(false)
  const navigate=useNavigate()

  const[projects,setProjects]=useState([])

  const getHomeProjects = async()=>{
    const result = await getHomeProjectAPI()

    if(result.status==200){
      setProjects(result.data)
    }else{
      setProjects([])
    }
  }

  console.log(projects);
  

  useEffect(()=>{
    getHomeProjects()
    if(sessionStorage.getItem("token")){
      setLoggedIn(true)
    }else{
      setLoggedIn(false)
    }
  },[])

  const handleProjectsPage=()=>{
    if(sessionStorage.getItem("token")){
      navigate("/projects")
    }else{
      alert("please login")
    }
  }

  return (
    <>
    <div  className="container-fluid home-container rounded bg-info">
        <Row className='align-items-center p-5'>
            <Col sm={12} md={6}>
            <h2 style={{fontSize:"80px",marginTop:"90px"}} className='project-title fw-bolder text-light'><i class="fa-solid fa-list-check"></i>Project Fair</h2>
            <p className='project-description text-light mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic ipsum odio quibusdam nisi. Quae ducimus nulla quibusdam ex commodi labore inventore eos, neque harum, qui accusantium libero impedit repellat excepturi.
            Atque modi dignissimos eius. Cupiditate cum maiores esse dolorum provident at quisquam est culpa. Rem, dignissimos ab dolorem sapiente saepe laudantium blanditiis illo id corporis quos doloribus aspernatur facilis sequi.
            Iusto pariatur cum quaerat ex maxime ducimus obcaecati nostrum.</p>
            {loggedIn?<Link to={'/dashboard'} className='btn btn-warning'>Manage Your Projects</Link>:<Link to={'/login'} className='btn btn-warning'>Start to Explore</Link>}
            </Col>

            <Col sm={12} md={6}>
            <img src={titleimage} className="project-image" alt="title" style={{marginLeft:"130px",marginTop:"50px"}}/>
            </Col>


        </Row>

    </div>

    {/* PROJECTS */}

    <div className="projects-section all-projects mt-5">
        <h1 className='text-center text-dark'>Explore Your Projects</h1>
     <marquee scrollAmount={25}>
     <div className="projects-slider">
    <Row className="scrolling-projects">
      {projects.length > 0 ? (
        projects.map((project, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={3} className="project-column">
            <ProjectCard project={project} />
          </Col>
        ))
      ) : (
        <p className="text-center">No projects available</p>
      )}
    </Row>
  </div>
     </marquee>

     <div className='text-center mt-5'>
        <button className='btn' onClick={handleProjectsPage} style={{textDecoration:"none",color:"red"}}>View More Projects</button>
    </div>
    </div>

    </>
  )
}

export default Home