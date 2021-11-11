import * as React from 'react';
import Grid from '@mui/material/Grid';
import { Button, Box, Typography, TextField} from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

import { makeStyles } from '@mui/styles';
import Infobuttonscss from '../../assets/js/Components/Bar/Infobuttoncss';

import Modal from '@mui/material/Modal';

const style = {
  position: 'absolute',
  top: '20%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '70%',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  
};

const useStyle = makeStyles(Infobuttonscss)


export default function Info(props) {

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const classes = useStyle(Infobuttonscss)

  return (
   <Grid container className={classes.bare}>
        <Grid item xs={3}>
            <Button variant="contained" className={classes.btnadd} onClick={handleOpen} > 
            <AddCircleOutlineIcon className={classes.icon}/>
            Ajouter </Button>
            {/**
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                >
                <Box sx={style}>
                    <Typography id="modal-modal-title" variant="h5" component="h4" textAlign='center'>
                    Ajouter un {props.titremodal}
                    </Typography>
                    
                </Box>
            </Modal>
            */}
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
