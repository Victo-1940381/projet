import { useContext, useEffect, useState } from "react";
import { LoginContext } from "../../contexte/loginContext";
import { useNavigate, useParams } from "react-router-dom";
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
  Alert
} from "@mui/material";
import axios from "axios";



function AjoutModifEdit() {
const [succes, setSucces] = useState(false);
  const { isLoggedIn, token, nomUser } = useContext(LoginContext);
  const [erreurs, setErreurs] = useState<string[]>([]);
  const [popupErreur, setPopupErreur] = useState(false);
  const anneeActuelle: number = new Date().getFullYear();
  const {id} = useParams();
  // Champs du formulaire
  const [nom, setNom] = useState("");
  const [description, setDescription] = useState<string>("");
  const [anneeFondation, setAnneeFondation] = useState<number>(0);
  const [idUser, setIdUser] = useState<number>(0);
  const min = 0;
  const max = anneeActuelle;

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
      if(id){
         axios.get(`http://127.0.0.1:3000/api/editeurs/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        const edit = res.data.editeur;
        setNom(edit.nom);
        setDescription(edit.description || '');
        setAnneeFondation(edit.annee_fondation);
      })
      .catch(err => console.error("Erreur editeur", err));
      }
    }
  }, [isLoggedIn, navigate, token, nomUser]);

 

  // Soumission à l'API
  async function AjouterEdit() {
    axios.post('http://127.0.0.1:3000/api/editeurs', {
        "nom": nom,
        "description": description.trim() === "" ? null : description,
        "annee_fondation": anneeFondation,
        "creer_par": idUser,
        "status": 2,
      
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
   async function ModifEdit() {
    axios.put(`http://127.0.0.1:3000/api/editeurs/${id}`, {
        "nom": nom,
        "description": description.trim() === "" ? null : description,
        "annee_fondation": anneeFondation,
        "creer_par": idUser,
        "status": 2,
      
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
      const msg = error.response?.data?.message || "Une erreur est survenue lors de la modification.";
      setErreurs([msg]);
      setPopupErreur(true);
    });
  }

  // Validation au clic
  const handleValidation = () => {
    const erreursTemp: string[] = [];

    if (!nom.trim()) erreursTemp.push("Le nom du développeur est requis.");
    if (anneeFondation < 0 || anneeFondation > anneeActuelle) {
      erreursTemp.push("L'année de fondation doit etre entre 0 et l'année actuelle.(" + anneeActuelle + ")");
    }

    if (erreursTemp.length > 0) {
      setErreurs(erreursTemp);
      setPopupErreur(true);
    } else {
      if(id){
        ModifEdit()
      } else{
        AjouterEdit();
      }
      
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', py: 6, backgroundColor: "white",paddingTop:10,flexgrow:1 }}>
      <Button onClick={()=>{navigate(-1)}} sx={{backgroundColor:"red", color:"white"}}>
                    retour
                </Button>
      {/* Container pour limiter la largeur totale et centrer le formulaire */}
      <Container maxWidth="md">
        
        <Typography variant="h2" align="center" sx={{ color: "black", mb: 4, fontWeight: 'bold' }}>
          {id ? (<> modifier un editeur</>):(<>ajouter un editeur</>)}
        </Typography>

        {/* Stack applique automatiquement un espacement vertical de 24px (spacing 3) entre chaque champ */}
        <Stack spacing={3}>
          
          {/* Nom du développeur */}
          <TextField 
            id="nom" 
            required 
            label="Nom de l'éditeur" 
            value={nom} 
            fullWidth 
            variant="outlined" 
            onChange={(e) => setNom(e.target.value)} 
          />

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
          {/* Année de fondation */}
          <TextField 
            id="anneeFondation" 
            required 
            label="Année de fondation" 
            type="number" 
            value={anneeFondation} 
            fullWidth 
            variant="outlined" 
            onChange={(e) => setAnneeFondation(Number(e.target.value))} 
            slotProps={{
          htmlInput: {
            min: min,
            max: max,
            step: 1,
          },}}
          />

          {/* Bouton Soumettre */}
          <Button 
            onClick={handleValidation} 
            variant="contained" 
            size="large"
            sx={{ py: 1.5, mt: 2 }}
          >
            {id ? (<>modifier un editeur</>):(<>ajouter un editeur</>)}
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
    {id ? (<>    L'éditeur a été modifier avec succès ! Redirection en cours...</>):(<>    L'éditeur a été ajouté avec succès ! Redirection en cours...</>)}
  </Alert>
</Snackbar>
    </Box>
  );
}

export default AjoutModifEdit;