import React, {useState, }from "react";
import {Typography, Button, Container, TextField } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';


import { makeStyles } from "@mui/styles";
import Header from "../components/Header";



const useStyles = makeStyles({
 btn : {
   fontSize: '25px !important',
   backgroundColor: "blue !important",
   
   '&:hover' : {
     backgroundColor: 'yellow !important'
   }  
 },
 title : {
  
   fontWeight:'bold !important',
   marginBottom: '20px !important',
 },
 field : {
  marginTop: '20px !important',
  marginBottom: '20px !important',
  display: 'block !important'
 },
 bg :{
  
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  backgroundRepeat: 'no-repeat'
 }
})

export default function Accueil() {
  const classes = useStyles();
  const [title, setTitle]= useState('')
  const [details, setDetails]= useState('')
  const [titleError, setTitleError]= useState(false)
  const [detailsError, setDetailsError]= useState(false)
  const handleSubmit = (e) =>{
    e.preventDefault()

    setTitleError(false)
    setDetailsError(false)

    if(title === ''){
      setTitleError(true)
    }
    if(details === ''){
      setDetailsError(true)
    }

    if(title && details){
      console.log(title,details)
    }
  }

    return (
     <div className={classes.bg}>
     <Header/>
      <Container>
      <Typography
      className={classes.title}
        variant="h2"
       >
         Tchikos
       </Typography>

       <form noValidate autoComplete="off" onSubmit={handleSubmit}>
      
        <TextField
        onChange={(e) => setTitle(e.target.value)}
          className={classes.field}
          color="secondary"
          label="note title"
          variant='outlined'
          fullWidth
          required
          error={titleError}
         
        />

        <TextField
        onChange={(e) => setDetails(e.target.value)}
          className={classes.field}
          color="secondary"
          label="details "
          variant='outlined'
          fullWidth
          required
         error={detailsError}
        />
        
        <Button 
       className={classes.btn}
       type="submit"
       variant="contained"
       color="secondary"
       startIcon={<SendIcon /> }
       >
         Submit
       </Button>
      
      
       </form>

       

      </Container>
     </div>
    )
  }
  