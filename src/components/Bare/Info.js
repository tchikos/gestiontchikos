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
    marginRight:"10px",
}
})


export default function Info() {
    const classes = useStyle()

  return (
   <Grid container >
        <Grid item xs={2}>
            <Button variant="contained"> 
            <AddCircleOutlineIcon className={classes.icon}/>
            Ajouter </Button>
        </Grid>
        <Grid item xs={2}>
            <Button variant="contained">
            <EditIcon className={classes.icon} />
             Modifier </Button>
        </Grid>
        <Grid item xs={2}>
            <Button variant="contained"> 
           <DeleteIcon className={classes.icon} />
            Supprimer</Button>
        </Grid>
        <Grid item xs={2}>
            <Button variant="contained">
            <PrintIcon className={classes.icon} />             
             Imprimer </Button>
        </Grid>
   </Grid>
  );
}
