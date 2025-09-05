import React from 'react'
import { MDBFooter, MDBContainer, MDBRow, MDBCol, MDBIcon } from 'mdb-react-ui-kit';
import { Button, Form } from 'react-bootstrap';

function Footer() {
  return (
    <div>
    <MDBFooter bgColor='dark' className='text-center text-lg-start text-muted'>
    
     <section className=''>
       <MDBContainer className='text-center text-md-start mt-5 p-3'>
         <MDBRow className='mt-3'>
           <MDBCol md="3" lg="4" xl="3" className='mx-auto mb-4'>
             <h6 className='text-uppercase fw-bold mb-4 text-light '>
               <MDBIcon className="ms-0" />
               <img src="https://www.citypng.com/public/uploads/preview/hd-shopping-cart-white-logo-icon-transparent-png-11640441682ecem2ohejv.png"  width="20px" height="20px" alt="" />
               PROJECT FAIR
                </h6>
                <p className='text-light'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat ratione minus porro quod officiis corporis odio dignissimos qui harum, iure fugit sequi nam, minima magnam nobis repudiandae ipsum quam obcaecati?
                </p>
            </MDBCol>

           <MDBCol md="2" lg="2" xl="2" className='mx-auto mb-4'>
             <h6 className='text-uppercase fw-bold mb-4 text-light'>Links</h6>
             <p>
               <a href='#!' style={{ textDecoration: "none" }} className='text-light'>
                 Home
               </a>
             </p>
             <p>
               <a href='#!' style={{ textDecoration: "none" }} className='text-light'>
                 Add Project
               </a>
             </p>
             <p>
               <a href='#!' style={{ textDecoration: "none" }} className='text-light'>
                 View Your Projects
               </a>
             </p>
           </MDBCol>

           <MDBCol md="3" lg="2" xl="2" className='mx-auto mb-4'>
             <h6 className='text-uppercase fw-bold mb-4 text-light'>Guides</h6>
             <p>
               <a href='#!'style={{ textDecoration: "none" }} className='text-light'>
                 React
               </a>
             </p>
             <p>
               <a href='#!' style={{ textDecoration: "none" }} className='text-light'>
                 React Bootstrap
               </a>
             </p>
             <p>
               <a href='#!' style={{ textDecoration: "none" }} className='text-light'>
                 Bootswatch
               </a>
             </p>
           </MDBCol>

           <MDBCol md="4" lg="3" xl="3" className='mx-auto mb-md-0 mb-4'>
             <h6 className='text-uppercase fw-bold mb-4 text-light'>Contact Us</h6>
             <section >

          <div className='d-flex justify-content-center justify-content-lg-between p-4 border-bottom'>
          <div>
           <Form.Control size="sm" type="text" placeholder="Enter Your Email" />
           </div>
           &nbsp;
           <div>
           <Button variant="success" size="sm">
             Subscribe
           </Button>
           </div>
          </div>

           <div className='d-flex justify-content-center justify-content-lg-between p-4 border-bottom'>
           <div>
             <a href='' className='me-4 text-light '>
               <MDBIcon fab icon="facebook-f" />
             </a>
             <a href='' className='me-4 text-light'>
               <MDBIcon fab icon="twitter" />
             </a>
             <a href='' className='me-4 text-light'>
               <MDBIcon fab icon="google" />
             </a>
             <a href='' className='me-4 text-light'>
               <MDBIcon fab icon="instagram" />
             </a>
             <a href='' className='me-4 text-light'>
               <MDBIcon fab icon="linkedin" />
             </a>
             <a href='' className='me-4 text-light'>
               <MDBIcon fab icon="github" />
             </a>
           </div>
           </div>
         </section>
           </MDBCol>
         </MDBRow>
       </MDBContainer>
     </section>

     <div className='text-center text-light  p-4' style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}>
       © 2021 Copyright:
       <a className='text-reset fw-bold text-light ' href='https://mdbootstrap.com/'>
         e-cart.com
       </a>
     </div>
   </MDBFooter>
    </div>
  )
}

export default Footer