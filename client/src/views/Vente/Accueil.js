import * as React from 'react';
import { styled,  } from '@mui/material/styles';
import {Box, Grid, } from '@mui/material';


import CssBaseline from '@mui/material/CssBaseline';

import Table from '../../components/Table/Table';
import InfoButtons from '../../components/Bare/InfoButtons';
import Tableinfo from '../../components/Table/Tableinfo'
import Appbar from '../../components/Bare/Appbar';
import Titre from '../../components/Bare/Titre'
import Information from '../../components/Bare/Information';






const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));


export default function Accueil() {
 

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <Appbar 
      name1="Gestion de stock"
      name2="gestion d'achat" 
      name3="gestion de vente" 
      name4="Gestion des comptes" 
      name5="Retour"
      name6="Déconnecter"
      btn1= "Bon de commande" 
      btn2="Bon de livraison"
      btn3="Bon de route"
      btn4="Facture Proforma"
      btn5="Liste des bons"

      />
      <Box component="main" sx={{ flexGrow: 1, p: 0,  }}>
        <DrawerHeader />
        
        <div>
        <Grid >
        <Titre name="Gestion de vente"/>
        </Grid>
        <Grid>
        <Information 
        person="Client"
        titre="Comptoir de vente"/>
        </Grid>
        <Grid container spacing={1} >
          <Grid item xs={8}>
            <Table/>
            <br/>
            <InfoButtons />
          </Grid>
          
          <Grid item xs={4} >
            <Tableinfo />
            <br/>
            
          </Grid>
          
        </Grid>
              
        
        </div>


      </Box>
    </Box>
  );
}
