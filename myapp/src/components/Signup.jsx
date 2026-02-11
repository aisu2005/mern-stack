import { Avatar, Button, TextField } from '@mui/material'
import React from 'react'

export const Signup = () => {
  return (
    <div>
        <h3>Sign Up Page</h3> <center>
        <Avatar alt='Aiswarya k' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_BfXQiDljgW3Z3sgA_8HNbQLT6I1UEkZoSs2JspU0bCWwWH8elcrXiiHdec5QrIR77LU&usqp=CAU" sx="width:80px;height:80px;"/></center>
        <TextField label="Name" variant='filled'/><br/><br/>
        <TextField label="Email" variant='filled'/><br/><br />
        <TextField label="Password" variant='outlined'/><br /><br />
        <Button variant='contained'>Sign Up</Button>

    </div>
    
  )
}
