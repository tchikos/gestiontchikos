import * as React from 'react';

import { Container, Grid, Typography, TextField, Card, Button} from '@mui/material';

import { makeStyles } from '@mui/styles';

import {  
  gql,
  useMutation
} from "@apollo/client";

import Produitcss from '../../assets/js/views/stock/Produitcss';



const ADD_PRODUIT = gql`
mutation Mutation {
  createProduct (
    product :{
        reference: $reference
        name: $name
        
       
    }
  ) {
    id
    reference
    name
    description
    quantity
    unitPrice
    discountPercent        
  }
}
`;

const useStyle = makeStyles(Produitcss)
export default function Produit(props) {
 
  const [addProd , {data,error}] = useMutation(ADD_PRODUIT);
  const [formData, setFormData] = React.useState({
    reference :null,
    name: null,
    
  });

  function submit(e){
    console.log("data", data)
    e.preventDefault();
    addProd({
      variables:{
        reference :formData.reference,
        name : formData.name,
      

      }
    })
  }

  const classes = useStyle()

  return (
    <Container>
        <Card className={classes.card}>
        <Typography  variant="h5" component="h4" textAlign='center' className={classes.titlecard}>
                    Ajouter un Produit
        </Typography>
        <hr width="350px"/>

        <form onSubmit={(e)=> {submit(e)}}>
        
        <Grid container xs={12} spacing={2} >
        <Grid item xs={4} >
             <TextField
                 onChange={(e) => {
              setFormData({
                ...formData,
                reference: e.target.value
              }
              )
            }
            }
              margin="normal"
              required
              fullWidth
              id="reference"
              label="reference"
              name="reference"
              autoFocus
            />
        </Grid>
        <Grid item xs={4} >
             <TextField
              onChange={(e) => {
              setFormData({
                ...formData,
                name: e.target.value
              }
              )
            }

            }
              margin="normal"
              required
              fullWidth
              id="name"
              label="name "
              name="name"              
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
