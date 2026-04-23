import { Grid, Typography, Container, CardMedia } from '@mui/material';
import urhoKuva from '../assets/komeeurho.png'; // Tuo kuva

function Home() {
  return (
    <Container style={{ marginTop: '20px' }}>
      <Grid container spacing={4} alignItems="center">
        
        {/* Vasen puoli: Kuva (vie 6 osaa 12:sta) */}
        <Grid item xs={12} md={6}>
          <CardMedia
            component="img"
            image={urhoKuva}
            alt="Urho"
            style={{ borderRadius: '10px' }}
          />
        </Grid>

        {/* Oikea puoli: Teksti (vie 6 osaa 12:sta) */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4">Tässä on Urho</Typography>
          <Typography variant="body1">
            Urho on söpö ja vähän vammanen mut söpö
          </Typography>
        </Grid>

      </Grid>
    </Container>
  );
}

export default Home;