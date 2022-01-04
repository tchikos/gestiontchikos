import * as React from 'react';
import { styled, } from '@mui/material/styles';
import {Box, Grid} from '@mui/material';


import CssBaseline from '@mui/material/CssBaseline';


import InfoButtons from '../../components/Bare/InfoButtons';

import Appbar from '../../components/Bare/Appbar';
import Titre from '../../components/Bare/Titre'
import TableComptes from '../../components/Table/TableComptes'

  
import Comptes from './Comptes'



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


const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));






export default function Account() {
 
  

  return (
    <Box  sx={{ display: 'flex' }}>
      <CssBaseline  />
      <Appbar
      name1="Gestion de stock"
      name2="gestion d'achat" 
      name3="gestion de vente" 
      name4="Gestion des comptes"
      name5="Retour"
      name6="Déconnecter"

      btn1="Fournisseurs"
      btn2="clients" 
       />
      <Box component="main" sx={{ flexGrow: 1, p: 0 }}>
        <DrawerHeader />
        
        <div>
        <Grid >
        <Titre name='Gestion des Comptes'/>
        </Grid>
        <Grid>   
        <ApolloProvider client={client}>
            <TableComptes  header=" Liste des comptes"/>       
        </ApolloProvider>
        </Grid>
              <br/>
        <Grid>
          <InfoButtons  comp={<Comptes />}/>
        </Grid>
        </div>


      </Box>
    </Box>
  );
}
