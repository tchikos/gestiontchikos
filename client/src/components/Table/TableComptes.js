import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Card from '@mui/material/Card';
import Tableinfocss from '../../assets/js/Components/Table/Tableinfocss';

import { makeStyles } from '@mui/styles';

import {
  useQuery,  useMutation
} from "@apollo/client";


import { DELETE_PRODUIT } from '../../Graphql/mutation/MutationProduit';
import { GetAll_Produits } from '../../Graphql/query/Query';
import { Button } from '@mui/material';


const columns = [
  { field: 'id', headerName: 'id', width: 220 },
  { field: 'type', headerName: 'Type', width: 130 },  
  { field: 'name',headerName: 'name', width: 190, },
  { field: 'quantity', headerName: 'quantity', width: 100 },
  { field: 'unitPrice',headerName: 'unitPrice', width: 100, },
  { field: 'discountPercent',headerName: 'discountPercent', width: 150, },
  { field: 'description',headerName: 'description', width: 200, },
];


const useStyle = makeStyles(Tableinfocss);

export default function DataTable(props) {
  const classes = useStyle(Tableinfocss)

  const produits = useQuery(GetAll_Produits);
  const [deleteProd ] = useMutation(DELETE_PRODUIT);

 
 
  if (produits.loading) {
    return (
      <div> 
        <p>
          loading
        </p>
      </div>
    )
  }
  if (produits.error) {
    return(
      <div>
        <p>
          message d'erreur
        </p>
      </div>
    )
  }
    

  return (    
     <div >
     <h1 > {props.header} </h1>
     { produits.data !== undefined && produits.data.getProducts.map((p) => {
       return (
         <div>
           {p.reference}
           <Button
            onClick={() =>{
              deleteProd({variables: {id: p.id}});
            }
            }
           >
             supprimer
           </Button>
         </div>
       )
        })}
      </div>
    
  );
}
    