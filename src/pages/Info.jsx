import { Container, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

function Info() {
  return (
    <Container maxWidth="md" style={{ marginTop: '20px' }}>
      <Typography variant="h4" gutterBottom>Lisätietoa whippeteistä</Typography>
      
      {/* Käytetään haitarivalikkoa, jotta sivu pysyy selkeänä */}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">Millaista on whippetin elämä?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Whippetti on sisällä rauhallinen sohvanvaltaaja, mutta ulkona 
            todellinen vauhtihirmu... (tähän lisää tekstiä)
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">Kasvatusperiaatteemme</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Meillä Marsan whippeteillä tärkeintä on koirien kokonaisvaltainen 
            hyvinvointi, laadukas ravinto ja riittävä liikunta...
          </Typography>
        </AccordionDetails>
      </Accordion>
    </Container>
  );
}

export default Info;