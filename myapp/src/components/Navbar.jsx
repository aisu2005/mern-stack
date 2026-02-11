import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar  = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h3>My App</h3> &nbsp;&nbsp;&nbsp;
                <Link to='/login' >
                <Button variant='contained' color='secondary'>Login</Button>
                </Link>

                    &nbsp;&nbsp;
                <Link to='/signup'> 
                <Button variant='contained' color='secondary'>Signup</Button>
                </Link> 

                    &nbsp;&nbsp;

                <Link to='/data'>
                <Button variant='contained' color='secondary'>Table</Button>
                </Link>

                 &nbsp;&nbsp;

                <Link to='/statebasics'>
                <Button variant='contained' color='secondary'>State Basics</Button>
                </Link>

                 &nbsp;&nbsp;
                <Link to='/counter'>
                <Button variant='contained' color='secondary'>Counter</Button>
                </Link>
                
                &nbsp;&nbsp;
                <Link to='/rename'>
                <Button variant='contained' color='secondary'>Rename</Button>
                </Link>

                &nbsp;&nbsp;
                <Link to='/card'>
                <Button variant='contained' color='secondary'>Cards</Button>
                </Link>
                

                

            </Toolbar>
        </AppBar>
        <br/><br/><br/><br/>
    </div>
  )
}

export default Navbar
