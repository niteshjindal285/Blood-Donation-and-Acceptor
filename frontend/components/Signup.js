import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Study from "../Anima/Study"
import Lottie from 'lottie-react';
import Typography from '@mui/material/Typography';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import AccountCircle from '@mui/icons-material/AccountCircle'; import App from "../App.css"
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import PhoneAndroidOutlinedIcon from '@mui/icons-material/PhoneAndroidOutlined';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import SignUp from '../Anima/SignUp.json'
import GoogleIcon from '@mui/icons-material/Google';
import { useState } from 'react';

export default function Signup() {
    const [data, setData] = useState({
        username:"",
        password:"",
        mobile:""
    })
    return (
        <>
            <Box component="section" sx={{ background: "linear-gradient(30deg, #314755, #26a0da)", minHeight: "100vh", padding: 0, display: "flex", alignItems: "center" }}>
                <Container sx={{ borderRadius: "200px" }}>
                    <Grid container justifyContent="center" sx={{ margin: 0, padding: 0, background: "white", borderRadius: "20px" }}>
                        <Grid item xs={6} sx={{ background: "", borderRadius: "20px 0px 0px 20px" }}>
                            <Lottie animationData={SignUp}></Lottie>
                        </Grid>
                        <Grid item xs={5} bgcolor={""}>
                            <Grid container sx={{ height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
                                <Grid item xs={9} textAlign={"center"}>
                                    <Typography varient="form" component="form">

                                        <Typography varient="h3" sx={{
                                            background: "linear-gradient(90deg, #00DBDE 0%, #FC00FF 100%)", WebkitTextFillColor: "transparent", WebkitBackgroundClip: "text", color: "blue", fontWeight: "bold", fontSize: "40px", textAlign: "center"
                                        }}>Sign Up</Typography>
                                        <Typography sx={{ color: "grey", marginY: "10px", fontSize: "15px" }}>
                                            Hey enter your detail to sign Up to your account
                                        </Typography>
                                        <TextField id="input-with-icon-textfield"
                                            sx={{ width: "100%", margin: "auto" }}
                                            // fullWidth
                                            onChange={(e) => {
                                                setData({
                                                    // username:e.target.value,
                                                })
                                                console.log()
                                            }}
                                            placeholder='Enter your Username/Email'
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <PersonOutlineOutlinedIcon />
                                                    </InputAdornment>
                                                ),
                                            }}
                                            defaultValue = {data.username}
                                            variant="outlined"
                                        />
                                        <TextField id="input-with-icon-textfield"
                                            sx={{ width: "100%", marginTop: "10px" }}
                                            placeholder='Enter your mobile'
                                            defaultValue = {data.mobile}

                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <PhoneAndroidOutlinedIcon />
                                                    </InputAdornment>
                                                ),
                                            }}
                                            onChange={(e) => {
                                                console.log(e.target.value)
                                            }}
                                            variant="outlined"
                                        />
                                        <TextField id="input-with-icon-textfield"
                                            sx={{ width: "100%", marginTop: "10px" }}
                                            placeholder='Enter your password'
                                            defaultValue = {data.password}

                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <VisibilityOutlinedIcon />
                                                    </InputAdornment>
                                                ),
                                            }}
                                            variant="outlined"
                                            onChange={(e) => {
                                                console.log(e.target.value)
                                            }}
                                        />

                                        <Typography sx={{ textAlign: 'left', color: "grey", fontSize: "15px", marginY: "10px" }}>
                                            Having Trouble in sign in?
                                        </Typography>
                                        <Button variant="contained" sx={{ textDecoration: "lowercase", marginY: "10px" }} fullWidth>Sign Up</Button>
                                        <Typography sx={{ marginTop: "20px", marginBottom: "8px", fontSize: "13px" }}>
                                            Or sign in with
                                        </Typography>
                                        <Button variant="outlined" sx={{ borderColor: "lightgray", color: "black" }} startIcon={<GoogleIcon />}>
                                            Google
                                        </Button>
                                        <Button variant="outlined" sx={{ marginLeft: "10px", borderColor: "lightgray", color: "black" }} startIcon={<FacebookOutlinedIcon />}>
                                            Facebook
                                        </Button>
                                        <Typography sx={{ marginTop: "30px", color: "gray" }}>
                                            Don't Have an account? <Link to="/SignIn" sx={{ color: "blue", textDecoration: "none" }}>SignIn Now</Link>
                                        </Typography>
                                    </Typography>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                </Container>
            </Box >
        </>
    );
}