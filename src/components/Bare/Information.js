import * as React from 'react';
import {Grid , TextField, Card, InputLabel ,FormControl ,NativeSelect } from '@mui/material/';


import { makeStyles } from '@mui/styles';
import { padding } from '@mui/system';

const useStyle = makeStyles({
prixt: {
    display:"grid",
    justifyContent:"center",
    border: '10px ridge #AED6F1',
    backgroundColor:"#D6EAF8",
    
   
},
cardinfo :{
    padding:'4px',
    boxShadow:'2px 3px 5px',
    marginTop:'-7px'
},
titre :{
    padding:'8px',
    boxShadow:'2px 3px 5px',
   marginTop:'12px'
}
})


export default function Information(props) {
    const classes = useStyle()


  return (
    <Grid container spacing={2} sx={{paddingLeft:1}}>
    <Grid item xs={2}>
        <Card className="info" className={classes.cardinfo}>
            <div>
              <strong> {props.person} : </strong>
            </div>
            <TextField id="outlined-basic" label="Nom fournisseur" variant="outlined" />
        </Card>  
    </Grid>
    <Grid item xs={2}>
                    
         <Card className="info" className={classes.cardinfo}>
            <div>
              <strong> Date et heure : </strong>
            </div>
            <div>
                <TextField id="outlined-basic" label="Date" variant="outlined" />              
            </div>
         </Card>
    </Grid>
    <Grid item xs={4} >
     
     <h2 className={classes.titre}> {props.titre} </h2>
     
    </Grid>
    <Grid item xs={4} className={classes.prixt}>
    <h2> Prix Total : <span> 10000000  Da </span> </h2> 
    </Grid>
  </Grid>
  );
}
