import * as React from 'react';
import { styled,  } from '@mui/material/styles';
import {Box, Grid} from '@mui/material';

import { makeStyles } from '@mui/styles';

import CssBaseline from '@mui/material/CssBaseline';


import InfoButtons from '../../components/Bare/InfoButtons';
import Appbar from '../../components/Bare/Appbar';
import Titre from '../../components/Bare/Titre'
import TableAccount from '../../components/Table/TableAccount'
import Stockcss from '../../assets/js/views/Stockcss';
import Produit from './Produit'






const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));








const useStyle = makeStyles(Stockcss)
export default function Stock() {
 
  const classes = useStyle(Stockcss)

  return (

    <Box  sx={{ display: 'flex' }}>
      <CssBaseline  classeName={classes.empty} />
      <Appbar
      name1="Gestion de stock"
      name2="gestion d'achat" 
      name3="gestion de vente" 
      name4="Gestion des comptes"
      name5="Retour"
      name6="Déconnecter"

      btn1="Rayons"
      btn2="" 
       />
      <Box component="main" sx={{ flexGrow: 1, p: 0 }}>
        <DrawerHeader />
        
        <div>
        <Grid >
        <Titre name='Gestion de stock'/>
        </Grid>
        <Grid>         
            <TableAccount  header=" Liste des produits"/>       
          
        </Grid>
              <br/>
        <Grid>
          <InfoButtons  comp={<Produit  /> }/>
        </Grid>
        </div>


      </Box>
    </Box>
    
  );
}
