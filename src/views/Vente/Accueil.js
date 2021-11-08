import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import {Box, Grid, Button} from '@mui/material';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';

import CssBaseline from '@mui/material/CssBaseline';

import Table from '../../components/Table/Table';
import InfoButtons from '../../components/Bare/InfoButtons';
import Tableinfo from '../../components/Table/Tableinfo'
import Appbar from '../../components/Bare/Appbar';
import Titre from '../../components/Bare/Titre'
import Information from '../../components/Bare/Information';


const drawerWidth = 240;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(9)} + 1px)`,
  },
});

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    ...(open && {
      ...openedMixin(theme),
      '& .MuiDrawer-paper': openedMixin(theme),
    }),
    ...(!open && {
      ...closedMixin(theme),
      '& .MuiDrawer-paper': closedMixin(theme),
    }),
  }),
);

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
