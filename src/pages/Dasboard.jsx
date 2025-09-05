import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Col, Row } from 'react-bootstrap'
import MyProject from '../components/MyProject'
import Profile from '../components/Profile'

function Dashboard() {

  const[username,setUsername]=useState("")

  useEffect(()=>{
    if(sessionStorage.getItem("username")){
      setUsername(sessionStorage.getItem("username"))
    }else{
      setUsername("")
    }
  },[])

  return (
    <div>
      <Header insideDashboard/>

      <Row>

    {/* my projects */}

      <Col sm={12} md={8}>
      <h2>Welcome <span className='text-warning fw-bolder'>{username}</span></h2>
      <MyProject/>
      </Col>

      {/* profile */}
      <Col sm={12} md={4}>
      <Profile/>
      </Col>
      </Row>
    </div>
  )
}

export default Dashboard