import * as React from 'react';
import {Grid, Paper, Button} from '@mui/material/';
import DeleteIcon from '@mui/icons-material/Delete';


import { makeStyles } from '@mui/styles';

const useStyle = makeStyles({
text: {
       

   marginTop:'-10px'
},
valider :{
  marginTop: "30px"
}
})


export default function Info() {
    const classes = useStyle()

  return (
    <div>
   <Grid container className={classes.prixt}>
       <Grid container >
         
         <Grid container className={classes.text}>
           <Grid item xs>
           <Paper> <h2> Montant :</h2>  </Paper>
           </Grid>
           <Grid item xs>
           <Paper > <h2> 10000000  Da </h2></Paper>
           </Grid>
         </Grid>
      
         <Grid container className={classes.text}>
           <Grid item xs>
           <Paper> <h2> TVA :</h2>  </Paper>
           </Grid>
           <Grid item xs>
           <Paper > <h2> 17 %</h2></Paper>
           </Grid>
         </Grid>
      
         <Grid container className={classes.text}>
           <Grid item xs>
           <Paper> <h2> Total ttc :</h2>  </Paper>
           </Grid>
           <Grid item xs>
           <Paper > <h2> 10000000  Da </h2></Paper>
           </Grid>
         </Grid>
        
         <Grid container className={classes.text}>
           <Grid item xs>
           <Paper> <h2> Aprés remise  :</h2>  </Paper>
           </Grid>
           <Grid item xs>
           <Paper > <h2> 10000000  Da </h2></Paper>
           </Grid>
         </Grid>
         
         <Grid container className={classes.text}>
           <Grid item xs>
           <Paper> <h2> Versement :</h2>  </Paper>
           </Grid>
           <Grid item xs>
           <Paper > <h2> 10000000  Da </h2></Paper>
           </Grid>
         </Grid>
         
         <Grid container className={classes.text}>
           <Grid item xs>
           <Paper> <h2> Reste :</h2>  </Paper>
           </Grid>
           <Grid item xs>
           <Paper > <h2> 10000000  Da </h2></Paper>
           </Grid>
         </Grid>
                 
       </Grid>
      
   </Grid>
   <Grid className={classes.valider}>
              <Button variant="contained"> 
                <DeleteIcon  />
                  Valider 
              </Button>
   </Grid>
 
   </div>
  );
}
