import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const Statebasics = () => {
  const [name, setName]=useState("Aiswarya") 
  const [input, setInput]=useState("")

  const inputhandler=(e)=>{
    console.log(e.target.value)
    setName(e.target.value)

  }
    const buttonHandler=()=>{
        setInput(name)
  }
  return (
    <div>
      <h1>Welcome {name}</h1>
      <TextField variant='outlined' onChange={inputhandler}/> <br /><br />
      <Button variant='contained' color='primary' onClick={buttonHandler}>submit</Button>
    </div>
  )
}

export default Statebasics