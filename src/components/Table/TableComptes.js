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
    
  }
}
`;





const columns = [
  { field: 'id', headerName: 'id', width: 70 },
  { field: 'reference', headerName: 'reference', width: 130 },
  { field: 'Quantité', headerName: 'Quantité', width: 100 },
  { field: 'Prix',headerName: 'Prix', width: 190, },
  { field: 'Tax',headerName: 'Tax', width: 100, },
  { field: 'Total',headerName: 'Total', width: 150, },
];

const rows = [
  { id: 1, lastName: 'Snow', reference: 'Jon', Quantité: 35 },
  { id: 2, lastName: 'Lannister', reference: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', reference: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', reference: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', reference: 'Daenerys', age: null },
  { id: 6, lastName: 'Melisandre', reference: 'fouad', age: 150 },
  { id: 7, lastName: 'Clifford', reference: 'Ferrara', age: 44 },
  { id: 8, lastName: 'Frances', reference: 'Rossini', age: 36 },
  { id: 9, lastName: 'Roxie', reference: 'Harvey', age: 65 },
];

const useStyle = makeStyles(Tableinfocss);

export default function DataTable(props) {

  function GetAllProduits() {
    const { loading, error, data } = useQuery(GetAll_Produits);
    const [produits, setProduits] = React.useState([]);
    React.useEffect( () => {
      if (data) {
        setProduits(data.getProducts);
      }
    }, [data]
  
    );
  
    
    return  (          
      <div >
       {produits.map((val) => {
         return (           
           <h1> {val.id} </h1>
           )
       }
       
       )}
       
      </div>
     
    );
  }  


    const classes = useStyle(Tableinfocss)

  return (
    <ApolloProvider client={client}>
    <Card className={classes.card}>
    <h1 > {props.header} </h1>
    
    <DataGrid
        rows={rows}
        columns={columns}
        
        rowsPerPageOptions={[5]}
        checkboxSelection
      />

      
    </Card>
    
    <GetAllProduits />
    </ApolloProvider>
  );
}
    