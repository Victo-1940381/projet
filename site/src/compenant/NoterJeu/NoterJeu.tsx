import { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../contexte/loginContext";
import { useNavigate } from "react-router-dom";
import { 
  Box, 
  Button, 
  Container,
  Stack,
  TextField, 
  Typography, 
  Checkbox, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogContentText, 
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  ListItemText,
  OutlinedInput,
  type SelectChangeEvent,
  Snackbar,
  Alert,
  Rating
} from "@mui/material";
import axios from "axios";
import type { JeuxVideo } from "../../model/jeuxvideo";

interface OptionSimple {
  id: number;
  nom: string;
}

function NoterJeu() {
const [succes, setSucces] = useState(false);
  const { isLoggedIn, token, nomUser } = useContext(LoginContext);
  const [erreurs, setErreurs] = useState<string[]>([]);
  const [popupErreur, setPopupErreur] = useState(false);
  const [note, setNote] = useState<number>(0);
  const [listeJeux, setListeJeux] = useState<OptionSimple[]>([]);
  const [idJeu, setIdJeu] = useState<number>(0);
  // Champs du formulaire
  const [description, setDescription] = useState<string>("");
  const [idUser, setIdUser] = useState<number>(0);


  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    } else {
     
      // Récupération de l'ID utilisateur
      axios.get(`http://127.0.0.1:3000/api/utilisateurs/nom/${nomUser}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setIdUser(res.data.utilisateur.id))
      .catch(err => console.error("Erreur ID utilisateur:", err));
    }
      // Récupération de l'ID utilisateur
      axios.get(`http://127.0.0.1:3000/api/jeux/approuves`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setListeJeux(res.data.jeux.map((jeu: JeuxVideo) => ({ id: jeu.id, nom: jeu.nom }))))
      .catch(err => console.error("Erreur ID utilisateur:", err));
    
  }, [isLoggedIn, navigate, token, nomUser]);

 

  // Soumission à l'API
  async function AjouterNote() {
    axios.post('http://127.0.0.1:3000/api/notes', {
        "jeu": idJeu,
        "creer_par": idUser,
        "note": note,
        "description": description.trim() === "" ? null : description
    }, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => {
        setSucces(true);
        setTimeout(() => {
            navigate('/');
        },1500);
    })
    .catch((error) => {
      console.error(error);
      const msg = error.response?.data?.message || "Une erreur est survenue lors de l'ajout.";
      setErreurs([msg]);
      setPopupErreur(true);
    });
  }

  // Validation au clic
  const handleValidation = () => {
    const erreursTemp: string[] = [];

   if (idJeu === 0) {
      erreursTemp.push("Veuillez sélectionner un jeu.");
    }
    if (note == 0 || note == null){
        erreursTemp.push("Veuillez entrer une note valide entre 1 et 5.");
    }


    if (erreursTemp.length > 0) {
      setErreurs(erreursTemp);
      setPopupErreur(true);
    } else {
      AjouterNote();
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', py: 6, backgroundColor: "white",paddingTop:10,flexgrow:1 }}>
      
      {/* Container pour limiter la largeur totale et centrer le formulaire */}
      <Container maxWidth="md">
        
        <Typography variant="h2" align="center" sx={{ color: "black", mb: 4, fontWeight: 'bold' }}>
          Noter un jeu
        </Typography>

        {/* Stack applique automatiquement un espacement vertical de 24px (spacing 3) entre chaque champ */}
        <Stack spacing={3}>
          
          <FormControl fullWidth>
            <InputLabel id="jeu-label">Jeu</InputLabel>
            <Select
              labelId="jeu-label"
              id="jeu-select"
              value={idJeu}
              onChange={(e) => setIdJeu(Number(e.target.value))}
            >
              {listeJeux.map((jeu) => (
                <MenuItem key={jeu.id} value={jeu.id}>
                  {jeu.nom}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 1 }}>
            <Rating
              name="note"
              value={note}
              sx={{fontSize:'6rem'}}
              max={5}
              precision={0.5}
              onChange={(e, newValue) => {
                setNote(newValue ?? 0);
              }}
            />
            </Box>
          {/* Description */}
          <TextField 
            id="description" 
            multiline 
            rows={4} 
            label="Description" 
            value={description} 
            fullWidth 
            variant="outlined" 
            onChange={(e) => setDescription(e.target.value)} 
          />

          {/* Bouton Soumettre */}
          <Button 
            onClick={handleValidation} 
            variant="contained" 
            size="large"
            sx={{ py: 1.5, mt: 2 }}
          >
            Ajouter la note
          </Button>

        </Stack>
      </Container>

      {/* Modal d'erreur */}
      <Dialog open={popupErreur} onClose={() => setPopupErreur(false)}>
        <DialogTitle id="titre-popup">Erreur de validation</DialogTitle>
        <DialogContent>
          <DialogContentText component="div" id="texte-popup">
            <ul style={{ paddingLeft: '20px', margin: 0 }}>
              {erreurs.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPopupErreur(false)} autoFocus>
            Fermer
          </Button>
        </DialogActions>
      </Dialog>
      {/* Notification de succès */}
<Snackbar 
  open={succes} 
  autoHideDuration={2000} 
  anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
>
  <Alert severity="success" variant="filled" sx={{ width: '100%' }}>
    La note a été ajouté avec succès ! Redirection en cours...
  </Alert>
</Snackbar>
    </Box>
  );
}

export default NoterJeu;