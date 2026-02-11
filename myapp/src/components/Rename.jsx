import { Button } from '@mui/material'
import React,{ useState }from 'react'

const Rename = () => {
    const [name,setName]=useState("")
    const btna=()=>{
      setName("Angular")
    }
    const btnr=()=>{
      setName("React")
    }
    const btnp=()=>{
      setName("Python")
    }


    
  return (
    <div>
        <h1>Welcome {name}</h1>
        <Button variant='contained' color='info' onClick={btna}>Angular</Button> 
        <Button variant='contained' color='error' onClick={btnr}>React</Button>
        <Button variant='contained' color='error' onClick={btnp}>Python</Button>



    </div>
  )
}

export default Rename