import { Outlet, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Stack } from '@mui/material';
import logo from '../assets/valiaikalogo.png'; 

function Layout() {
  return (
    <>
      <AppBar position="static" style={{ backgroundColor: '#fff', color: '#000' }}>
        <Toolbar>
          <img src={logo} alt="Logo" style={{ height: '50px', marginRight: '15px' }} />
          
          <Typography variant="h6" style={{ flexGrow: 1 }}>
            Marsan whippetit
          </Typography>

          {/* Tässä on päivitetty valikko */}
          <Stack direction="row" spacing={2}>
            <Button color="inherit" component={Link} to="/">Koti</Button>
            <Button color="inherit" component={Link} to="/lisatietoa">Lisätietoa</Button>
            <Button color="inherit" component={Link} to="/yhteystiedot">Ota yhteyttä</Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <div style={{ padding: '20px' }}>
        <Outlet />
      </div>
    </>
  );
}

export default Layout;