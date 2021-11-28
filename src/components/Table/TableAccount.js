import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Card from '@mui/material/Card';
import Tableinfocss from '../../assets/js/Components/Table/Tableinfocss';

import { makeStyles } from '@mui/styles';

import {

  useQuery,
  gql
} from "@apollo/client";



const GetAll_Produits = gql`
query Query {
  getProducts {
    id
    reference
    name
    quantity
    unitPrice
    discountPercent
    description
  }
}
`;


const columns = [
  { field: 'id', headerName: 'id', width: 220 },
  { field: 'reference', headerName: 'reference', width: 130 },  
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
    <div>  
     <div style={{ height: 450, width: '100%' }}>
     <Card className={classes.card}>
     <h1 > {props.header} </h1>
      <DataGrid
        rows={ produits.data !== undefined && produits.data.getProducts.map((p) => ({ ...p, }))}
        columns={columns}
        
        rowsPerPageOptions={[5]}
        checkboxSelection
      />
      </Card>
      </div>
    </div>
  );
}
    