import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import {Box, Grid, Button} from '@mui/material';

import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import CssBaseline from '@mui/material/CssBaseline';
import { makeStyles, propsToClassKey } from '@mui/styles';

import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';


import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import GridViewIcon from '@mui/icons-material/GridView';
import { Link } from 'react-router-dom';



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


const useStyle = makeStyles({
    btnmenu: {
      
       marginLeft:'10px !important',
       fontFamily:'Quicksand !important',
       fontWeight: 'Bold !important',
       backgroundColor:'#F5F5F5 !important',
       border: '2px solid black !important',
       color:"black !important",
       '&:hover' :{
           backgroundColor:'rgb(232, 219, 201)  !important',
           boxShadow:'2px 5px  !important'
       }
    },
    link: {
      textDecoration:'none  !important',
      color:'black  !important'
    }
    })


export default function Appbar(props) {

    const classes = useStyle()

    const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" open={open} style={{backgroundColor:'rgb(126, 170, 205)'}}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{
              marginRight: '36px',
              ...(open && { display: 'none' }),
            }}
          >
            <MenuIcon />
          </IconButton>
          
          <div>
            <Grid container  
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
            >
                
                <Grid >
                    <Button variant="contained"  className={classes.btnmenu}>
                        {props.btn1}
                    </Button>
                </Grid>
                <Grid >
                    <Button variant="contained"   className={classes.btnmenu}>
                        {props.btn2}
                    </Button>
                </Grid>
                <Grid >
                    <Button variant="contained"   className={classes.btnmenu}>
                        {props.btn3}
                    </Button>
                </Grid>
                <Grid >
                    <Button variant="contained"  className={classes.btnmenu}>
                        {props.btn4}
                    </Button>
                </Grid>
                <Grid >
                    <Button variant="contained"  className={classes.btnmenu}>
                        {props.btn5}
                    </Button>
                </Grid>
                
            </Grid>
          </div>
          
        </Toolbar>
      </AppBar>
      <Drawer variant="permanent" open={open}>
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
          Bienvenue
            {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
        {/**
          {['Gestion de stock', 'Gestion achat', 'Gestion de vente','Gestion des comptes'].map((text, index) => (
            */}
            <Link  to="/stock" className={classes.link}>
            <ListItem button >
              <ListItemIcon>
                <GridViewIcon/> 
              </ListItemIcon>
              <ListItemText primary={props.name1} />
            </ListItem>
            </Link>

            <Link to="/vente" className={classes.link}>
            <ListItem button >
              <ListItemIcon>
                <AddShoppingCartIcon/> 
              </ListItemIcon>
              <ListItemText primary={props.name2} />
            </ListItem>
            </Link>

            <Link to="/" className={classes.link}>
            <ListItem button >
              <ListItemIcon>
                <ShoppingCartIcon/> 
              </ListItemIcon>
              <ListItemText primary={props.name3} />
            </ListItem>
            </Link>

            <Link to="/account" className={classes.link}>
            <ListItem button >
              <ListItemIcon>
                <ManageAccountsIcon/> 
              </ListItemIcon>
              <ListItemText primary={props.name4} />
            </ListItem>
            </Link>

        </List>
        <Divider />
        <List>
        {/**
          {['Gestion de stock', 'Gestion achat', 'Gestion de vente','Gestion des comptes'].map((text, index) => (
            */}
            <Link  className={classes.link}>
            <ListItem button >
              <ListItemIcon>
                <ArrowBackIcon/> 
              </ListItemIcon>
              <ListItemText primary={props.name5} />
            </ListItem>
            </Link>

            <Link className={classes.link}>
            <ListItem button >
              <ListItemIcon>
                <ExitToAppIcon/> 
              </ListItemIcon>
              <ListItemText primary={props.name6} />
            </ListItem>
            </Link>

            
            
        </List>
      </Drawer>
     
    </Box>
  );
}
