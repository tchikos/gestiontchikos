import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Card from '@mui/material/Card';
import Tableinfocss from '../../assets/js/Components/Table/Tableinfocss';

import { makeStyles } from '@mui/styles';

const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'firstName', headerName: 'Description', width: 130 },
  { field: 'lastName', headerName: 'Quantité', width: 100 },
  { field: 'age',headerName: 'Prix', width: 190, },
  { field: 'aa',headerName: 'Tax', width: 100, },
  { field: 'a',headerName: 'Total', width: 150, },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
  { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
  { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
  { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
  { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];

const useStyle = makeStyles(Tableinfocss);

export default function DataTable(props) {

    const classes = useStyle(Tableinfocss)

  return (
    <Card className={classes.card}>
    <h1 > {props.header} </h1>
      <DataGrid 
        rows={rows}
        columns={columns}
        pageSize={9}
        rowsPerPageOptions={[5]}
        checkboxSelection
      />
    </Card>
  );
}
    