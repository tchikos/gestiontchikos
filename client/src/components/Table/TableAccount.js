import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Card from '@mui/material/Card';
import Tableinfocss from '../../assets/js/Components/Table/Tableinfocss';

import { makeStyles } from '@mui/styles';

import {
  useQuery,  
} from "@apollo/client";



import { GetAll_Produits } from '../../Graphql/query/Query';


const columns = [
  { field: 'id', headerName: 'Id', width: 220 },
  { field: 'reference', headerName: 'Reference', width: 130 },  
  { field: 'name',headerName: 'Name', width: 190, },
  { field: 'quantity', headerName: 'Quantity', width: 100 },
  { field: 'unitPrice',headerName: 'UnitPrice', width: 100, },
  { field: 'discountPercent',headerName: 'DiscountPercent', width: 150, },
  { field: 'description',headerName: 'Description', width: 200, },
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
     <div >
     <h1 > {props.header} </h1>
     <Card className={classes.card}>     
      <DataGrid
        rows={ produits.data !== undefined && produits.data.getProducts.map((p) => ({ ...p, }))}
        columns={columns}       
        rowsPerPageOptions={[100]}
        checkboxSelection
        
      />
      </Card>
      </div>
    
  );
}
    