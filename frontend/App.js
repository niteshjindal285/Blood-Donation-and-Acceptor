import React from 'react'
import Date from './components/Date'
import DrawerTemp from './components/DrawerTemp'
import Dailog from './components/Dailog'
import Parrot from "./Anima/Parrot.json"
import Study from "./Anima/Study.json"
import Login from './components/Login'
// import Lottie from './components/Lottie'
import Lottie from 'lottie-react'
import Box from './components/Box'
import { BrowserRouter } from 'react-router-dom'
import Routing from './components/Routing'
import { useState } from 'react'
import { TextField, Button } from '@mui/material'
import Typography from '@mui/material/Typography';
import { Paper } from '@mui/material'

export default function App() {
  let [data, setData] = useState({
    username: "ashu@gmail.com",
    password: "ashu8218733"
  })
  return (
    <BrowserRouter>

      {/* // <Date />
// <DrawerTemp />
// <Dailog />
// <div style={{ width: "100px" }}>
//   <Lottie animationData={Study} />
// </div> */}
      {/* <Login /> */}
      {/* // <Box /> */}
      <Routing/>
      {/* <div>
        <Paper elevation={18}>
          <form onSubmit={(e) => {
            e.preventDefault()
            console.log(data)
          }}>
            <TextField
              id="email"
              label="Email"
              // className={classes.textField}
              InputProps={{
                // className: classes.input
              }}
              type="email"
              name="email"
              autoComplete="email"
              margin="normal"
              onChange={(e) => {
                setData({
                  ...data,
                  username: e.target.value,
                } )}}

                variant = "outlined"
                // required
                autoFocus

                  />
            <TextField
              id="outlined"
              label="Password"
              // className={classes.textField}
              InputProps={{
                // className: classes.input
              }}
              type="password"
              autoComplete="current-password"
              margin="normal"
              variant="outlined"
              onChange={(e)=>{
                setData({
                  ...data,
                  password: e.target.value,
                })
              }}
              // required
            />
            <Typography  />
            <Button
              type="submit"
              variant="contained"
              color="inherit"
              // className={classes.button}
            >
              Login
            </Button>
          </form>
        </Paper>
      </div> */}

    </BrowserRouter>
  )
}
