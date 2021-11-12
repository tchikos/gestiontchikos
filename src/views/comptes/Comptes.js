import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import {Box, Container, Grid, Typography, TextField, Card, Button, Select , FormControl ,InputLabel ,MenuItem } from '@mui/material';

import { makeStyles } from '@mui/styles';






import Produitcss from '../../assets/js/views/stock/Produitcss';




const useStyle = makeStyles(Produitcss)
export default function Produit(props) {
 
  const classes = useStyle()


  const [age, setAge] = React.useState('');

  const handleChange = (event) => {
    setAge(event.target.value);
  };


  return (
    <Container>
        <Card className={classes.card}>
        <Typography  variant="h5" component="h4" textAlign='center' className={classes.titlecard}>
                    Ajouter un Compte
        </Typography>
        <hr width="350px"/>

        <form noValidate autoComplete="off">
        
        <Grid container xs={12} spacing={2} >
        <Grid item xs={4} >
        <FormControl fullWidth style={{marginTop:'16px'}}>
            <InputLabel id="demo-simple-select-label">Type</InputLabel>
                <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={age}
                    label="Age"
                    onChange={handleChange}
                >
                <MenuItem value={"C"}>Client</MenuItem>
                <MenuItem value={"F"}>Fournisseur</MenuItem>
                <MenuItem value={"G"}>Gérant</MenuItem>
            </Select>
        </FormControl>
        </Grid>
        <Grid item xs={4} >
             <TextField
              margin="normal"
              required
              fullWidth
              id="Nom"
              label="Nom "
              name="Nom"              
              autoFocus
            />
        </Grid>
        <Grid item  xs={4}>
             <TextField
              margin="normal"
              required
              fullWidth
              id="Phone"
              label="Phone "
              name="Phone"             
              autoFocus
            />
        </Grid>
        <Grid item  xs={4}>
             <TextField
              margin="normal"
              required
              fullWidth
              id="Adresse "
              label="Adresse  "
              name="Adresse "
              autoFocus
            />
        </Grid>
        <Grid item  xs={4}>
             <TextField
              margin="normal"
              required
              fullWidth
              id="Email"
              label="Email "
              name="Email"
              autoFocus
            />
        </Grid>
        <Grid item  xs={4}>
             <TextField
              margin="normal"
              required
              fullWidth
              id="Localisation"
              label="Localisation"
              name="Localisation"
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
