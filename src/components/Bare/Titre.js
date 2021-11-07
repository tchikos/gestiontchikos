import * as React from 'react';
import {Alert, Grid} from '@mui/material/';
import Stack from '@mui/material/Stack';
import { makeStyles } from '@mui/styles';

const useStyle = makeStyles({
    titre: {
        justifyContent:'center',
        fontFamily:'Quicksand',
       fontWeight: 'Bold',
       fontSize:'20px',
       backgroundColor:'#E5E8E8',
       padding:'1   0px',
       marginTop:"8px",
             
    },
    
    })



export default function Titre(props) {

    const classes = useStyle()

  return (
    <Grid sx={{ width: '100%' }}>
      <h1 className={classes.titre}> {props.name} </h1>
     
    </Grid>
  );
}
