import * as React from 'react';
import Grid from '@mui/material/Grid';


import { makeStyles } from '@mui/styles';

const useStyle = makeStyles({
prixt: {
    display:"grid",
    justifyContent:"center"
   
},
})


export default function Info() {
    const classes = useStyle()

  return (
   <Grid container className={classes.prixt}>
       <Grid component="span" sx={{ p: 1, border: '2px dashed grey' }} >
         <h2> Prix Total : <span> 10000000  Da </span> </h2>              
       </Grid>
   </Grid>
  );
}
