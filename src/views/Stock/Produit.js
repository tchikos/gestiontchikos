import * as React from 'react';

import { Container, Grid, Typography, TextField, Card, Button} from '@mui/material';

import { makeStyles } from '@mui/styles';

import {  
  gql,
  useMutation
} from "@apollo/client";

import Produitcss from '../../assets/js/views/stock/Produitcss';



const ADD_PRODUIT = gql`
mutation createProduct ($reference:String! $name:String! $description:String! $quantity:Int! $unitPrice:Float! $discountPercent:Float,) {
  createProduct (
    product :{
        reference: $reference
        name: $name
        description :$description
        quantity : $quantity
        unitPrice : $unitPrice
        discountPercent: $discountPercent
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
 
  const [addProd , { data, error}] = useMutation(ADD_PRODUIT);
  const [formData, setFormData] = React.useState({
    reference :null,
    name: null,
    description :null,
    quantity: null,
    unitPrice :null,
    discountPercent :null,
  });

  function submit(e){
    
    e.preventDefault();
    console.log(formData)
    addProd({
      variables:{
        reference :formData.reference,
        name : formData.name,
        description :formData.description,
        quantity :parseInt(formData.quantity),
        unitPrice: parseInt(formData.unitPrice),
        discountPercent :parseInt(formData.discountPercent),
      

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
        <Grid item xs={4} >
             <TextField
                 onChange={(e) => {
              setFormData({
                ...formData,
                description: e.target.value
              }
              )
            }
            }
              margin="normal"
              required
              fullWidth
              id="description"
              label="description"
              name="description"
              autoFocus
            />
        </Grid>
        <Grid item xs={4} >
             <TextField
              onChange={(e) => {
              setFormData({
                ...formData,
                quantity: e.target.value
              }
              )
            }

            }
              margin="normal"
              required
              fullWidth
              id="quantity"
              label="quantity "
              name="quantity"              
              autoFocus
            />
        </Grid> 
        <Grid item xs={4} >
             <TextField
                 onChange={(e) => {
              setFormData({
                ...formData,
                unitPrice: e.target.value
              }
              )
            }
            }
              margin="normal"
              required
              fullWidth
              id="unitPrice"
              label="unitPrice"
              name="unitPrice"
              autoFocus
            />
        </Grid>
        <Grid item xs={4} >
             <TextField
              onChange={(e) => {
              setFormData({
                ...formData,
                discountPercent: e.target.value
              }
              )
            }

            }
              margin="normal"
              required
              fullWidth
              id="discountPercent"
              label="discountPercent"
              name="discountPercent"              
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
