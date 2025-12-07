import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, Container } from '@mui/system';

export default function Fetch() {
  let onCallApi = async () => {
    let data = await fetch("https://api.thecatapi.com/v1/images/search");
    let response = await data.json()
    console.log(response)
  }
 onCallApi()
  return (
    <>
    </>
  )
}