import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import {Box, Container, Grid, Typography, TextField, Card, Button} from '@mui/material';

import { makeStyles } from '@mui/styles';






import Produitcss from '../../assets/js/views/stock/Produitcss';




const useStyle = makeStyles(Produitcss)
export default function Produit(props) {
 
  const classes = useStyle()

  return (
    <Container>
        <Card className={classes.card}>
        <Typography  variant="h5" component="h4" textAlign='center' className={classes.titlecard}>
                    Ajouter un Produit
        </Typography>
        <hr width="350px"/>

        <form noValidate autoComplete="off">
        
        <Grid container xs={12} spacing={2} >
        <Grid item xs={4} >
             <TextField
              margin="normal"
              required
              fullWidth
              id="ref"
              label="reference"
              name="ref"
              autoFocus
            />
        </Grid>
        <Grid item xs={4} >
             <TextField
              margin="normal"
              required
              fullWidth
              id="description"
              label="description "
              name="description"              
              autoFocus
            />
        </Grid>
        <Grid item  xs={4}>
             <TextField
              margin="normal"
              required
              fullWidth
              id="quantité"
              label="quantité "
              name="quantité"             
              autoFocus
            />
        </Grid>
        <Grid item  xs={4}>
             <TextField
              margin="normal"
              required
              fullWidth
              id="prix unit"
              label="prix unit "
              name="prix unit"
              autoFocus
            />
        </Grid>
        <Grid item  xs={4}>
             <TextField
              margin="normal"
              required
              fullWidth
              id="remise"
              label="remise "
              name="remise"
              autoFocus
            />
        </Grid>
        <Grid item  xs={4}>
             <TextField
              margin="normal"
              required
              fullWidth
              id="Tax"
              label="Tax"
              name="Tax"
              autoFocus
            />
        </Grid>
        <Grid item  xs={4}>
             <TextField
              margin="normal"
              required
              fullWidth
              id="Total"
              label="Total"
              name="Total"
              autoFocus
            />
        </Grid>
        </Grid>

        <Button 
        className={classes.btn}
        type="submit"
        variant="contained"
        >
            Valider
        </Button>
        
        </form>
        </Card>
    </Container>
  );
}
