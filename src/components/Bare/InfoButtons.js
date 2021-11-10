import * as React from 'react';
import Grid from '@mui/material/Grid';
import { Button} from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

import { makeStyles } from '@mui/styles';
import Infobuttonscss from '../../assets/js/Components/Bar/Infobuttoncss';

const useStyle = makeStyles(Infobuttonscss)


export default function Info() {
    const classes = useStyle(Infobuttonscss)

  return (
   <Grid container className={classes.bare}>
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
