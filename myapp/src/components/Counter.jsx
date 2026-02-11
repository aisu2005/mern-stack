import { Button } from '@mui/material'
import React, { useState } from 'react'

const Counter = () => {
    const[a,seta]=useState(0)
    
    const countPlus=()=>{
        seta(a+1)
    }
    const countMinus=()=>{
        seta(a-1)
    }
  return (
    <div>
        <h1>Counter {a}</h1>
        <Button variant='contained' color='info' onClick={countPlus}>+</Button> &nbsp;&nbsp;
        <Button variant='contained' color='error' onClick={countMinus}>-</Button>
        
    </div>
  )
}

export default Counter