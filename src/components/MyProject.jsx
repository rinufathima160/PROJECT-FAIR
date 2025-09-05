import React, { useContext, useEffect, useState } from 'react'
import AddProject from '../components/AddProject'
import { deleteProjectAPI, getUserProjectAPI } from '../services/allAPI'
import { addProjectResponseContext, editProjectResponseContext } from '../ContextAPI/ContextShare'
import EditProject from './EditProject'
import { toast } from 'react-toastify'


function MyProject() {
  const{addProjectResponse,setAddProjectResponse}=useContext(addProjectResponseContext)
  const{editProjectResponse,setEditProjectResponse}=useContext(editProjectResponseContext)

  const[projects,setProjects]=useState([])

  const getUserProjects= async()=>{
   const token = sessionStorage.getItem("token")
   console.log(token);

   if(token){
     const reqHeader={
       "authorization":`Bearer ${token}`,
       "Content-Type":"multipart/form-data"
     }
     // api call
     const result = await getUserProjectAPI(reqHeader)
     if(result.status===200){
       setProjects(result.data)
     }else{
       console.log(result);
       
     }
   }
  }


  const handleDelete = async(pid)=>{
    const token = sessionStorage.getItem("token")
    console.log(token);
 
    if(token){
      const reqHeader={
        "authorization":`Bearer ${token}`,
        "Content-Type":"multipart/form-data"
      }
      try{
        const result = await deleteProjectAPI(pid,reqHeader)
        if(result.status==200){
          getUserProjects()
          }else{
            toast.warning(result.response.data)
          }
        
      }catch(err){
        console.log(err);
      }
  }
}
  console.log(projects);
  useEffect(()=>{
   getUserProjects()
  },[addProjectResponse,editProjectResponse])
  return (
    <>
      <div className='card shadow p-3 mt-5'>
    <div className="d-flex">
      <h2>My Projects</h2>
      </div>
      <div className="ms-auto">
          <AddProject/>
      </div>
      <div className="mt-4">
        {/* collection of user projects */}
       {projects.length>0?projects.map((project,index)=>(
          <div key={index} className='border d-flex align-items-center rounded p-3'>
          <h4>{project?.title}</h4>
          <div className='d-flex ms-auto'>
            <EditProject project={project}/>
            <a className='me-3 btn text-dark' href={project?.github}><i class="fa-brands fa-github"></i></a>
            <button className='btn text-dark' onClick={()=>handleDelete(project?._id)}><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
       )): <p className='text-danger'>No Projects Added Yet!!!</p>}
       
      </div>
    </div>

   </>
  )
}

export default MyProject