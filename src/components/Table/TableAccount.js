import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Card from '@mui/material/Card';
import Tableinfocss from '../../assets/js/Components/Table/Tableinfocss';

import { makeStyles } from '@mui/styles';

import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
  useQuery,
  gql
} from "@apollo/client";


const client = new ApolloClient({
  uri: 'https://business-manager-service.azurewebsites.net/graphql?fbclid=IwAR0rSY7f2xB2BcZ9sEHqSOcOWQWeeIyF0fImB3UKJn-4258Q6ZSMChWWkME',
  cache: new InMemoryCache()
});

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

  const { loading, error, data } = useQuery(GetAll_Produits);
  console.log("data", data )
  if (loading) {
    return (
      <div> 
        <p>
          loading
        </p>
      </div>
    )
  }
  if (error) {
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
        rows={ data != undefined && data.getProducts.map((p) => ({ ...p, }))}
        columns={columns}
        
        rowsPerPageOptions={[5]}
        checkboxSelection
      />
      </Card>
    </div>
    {/**
      <table>
  <tr>
    <th>id:</th>
    <th>reference</th>
    <th>Country</th>
  </tr>
  <tr>
    <td>{
          data != undefined && data.getProducts.map((product) =>{
            return <div>
           {product.id} 
            
            </div>
          })
        }</td>
    <td>{
          data != undefined && data.getProducts.map((product) =>{
            return <div>
             {product.reference} 
            
            </div>
          })
        }</td>
    <td>{
          data != undefined && data.getProducts.map((product) =>{
            return <div>
             {product.name} 
            
            </div>
          })
        }</td>
  </tr>
  
</table>
*/}

    </div>
  );
}
    