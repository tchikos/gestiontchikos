import * as React from 'react';
import Grid from '@mui/material/Grid';
import { Button,} from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

import { makeStyles } from '@mui/styles';
import Infobuttonscss from '../../assets/js/Components/Bar/Infobuttoncss';

import Modal from '@mui/material/Modal';




const useStyle = makeStyles(Infobuttonscss)


export default function Info(props) {
    // add button
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);


    // delete button
    const [openD, setOpenD] = React.useState(false);
    const handleOpenD = () => setOpenD(true);
    const handleCloseD = () => setOpenD(false);

    //Update button

    const classes = useStyle(Infobuttonscss)

  return (
   <Grid container className={classes.bare}>
        <Grid item xs={3}>
            <Button variant="contained" className={classes.btnadd} onClick={handleOpen} > 
            <AddCircleOutlineIcon className={classes.icon}/>
            Ajouter </Button>
           
            <Modal
                
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                >
                
                   
                    {props.comp}
                
            </Modal>
            
        </Grid>
        <Grid item xs={3}>
            <Button variant="contained" className={classes.btnupdate}>
            <EditIcon className={classes.icon} />
             Modifier </Button>
             
        </Grid>
        <Grid item xs={3} >
            <Button variant="contained" className={classes.btndelete} onClick={handleOpenD}> 
           <DeleteIcon className={classes.icon} />
            Supprimer</Button>

            <Modal
                
                open={openD}
                onClose={handleCloseD}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                >
                
                   
                    {props.compDelete}
                
            </Modal>

        </Grid>
        <Grid item xs={3}>
            <Button variant="contained" className={classes.btnprint} >
            <PrintIcon className={classes.icon} />             
             Imprimer </Button>
        </Grid>
   </Grid>
  );
}
