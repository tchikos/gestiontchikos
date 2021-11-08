import * as React from 'react';
import Grid from '@mui/material/Grid';
import { Button} from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

import { makeStyles } from '@mui/styles';

const useStyle = makeStyles({
icon: {
    marginRight:"10px !important",
},
btndelete:{
    backgroundColor : 'rgb(255, 102, 102) !important',
    '&:hover': {
        backgroundColor :'rgb(255, 179, 179) !important',
        color :'black !important'
    } 
},
btnadd:{
    backgroundColor :'rgb(83, 198, 83) !important',
    '&:hover': {
        backgroundColor :'rgb(179, 230, 179) !important',
        color :'black !important'
    } 
},
btnupdate:{
    backgroundColor :'rgb(0, 128, 255) !important',
    borderStyle :'10px !important',
    '&:hover': {
        backgroundColor :'rgb(153, 204, 255) !important',
        color :'black !important'
    } 
},
btnprint:{
    backgroundColor :'rgb(103, 128, 152) !important',
    '&:hover': {
        backgroundColor :'rgb(194, 204, 214) !important',
        color :'black !important'
    } 
}
})


export default function Info() {
    const classes = useStyle()

  return (
   <Grid container >
        <Grid item xs={3}>
            <Button variant="contained" className={classes.btnadd}> 
            <AddCircleOutlineIcon className={classes.icon}/>
            Ajouter </Button>
        </Grid>
        <Grid item xs={3}>
            <Button variant="contained" className={classes.btnupdate}>
            <EditIcon className={classes.icon} />
             Modifier </Button>
        </Grid>
        <Grid item xs={3} >
            <Button variant="contained" className={classes.btndelete}> 
           <DeleteIcon className={classes.icon} />
            Supprimer</Button>
        </Grid>
        <Grid item xs={3}>
            <Button variant="contained" className={classes.btnprint}>
            <PrintIcon className={classes.icon} />             
             Imprimer </Button>
        </Grid>
   </Grid>
  );
}
