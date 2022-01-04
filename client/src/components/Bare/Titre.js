import * as React from 'react';
import { Grid} from '@mui/material/';

import { makeStyles } from '@mui/styles';
import Titrecss from '../../assets/js/Components/Bar/Titrecss';

const useStyle = makeStyles(Titrecss)



export default function Titre(props) {

    const classes = useStyle(Titrecss)

  return (
    <Grid sx={{ width: '100%' }}>
      <h1 className={classes.titre}> {props.name} </h1>
     
    </Grid>
  );
}
