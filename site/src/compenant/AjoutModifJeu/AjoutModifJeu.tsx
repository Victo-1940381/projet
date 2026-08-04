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
import { DatePicker } from "@mui/x-date-pickers";
import dayjs, { Dayjs } from "dayjs";
import axios from "axios";

interface OptionSimple {
  id: number;
  nom: string;
}

function AjoutModifJeu() {
const [succes, setSucces] = useState(false);
  const { isLoggedIn, token, nomUser } = useContext(LoginContext);
  const [erreurs, setErreurs] = useState<string[]>([]);
  const [popupErreur, setPopupErreur] = useState(false);
  const {id} = useParams();
  // Champs du formulaire
  const [nom, setNom] = useState("");
  const [description, setDescription] = useState<string>("");
  const [datesortie, setDateSortie] = useState<Dayjs>(dayjs());
  const [idUser, setIdUser] = useState<number>(0);
  const [note, setNote] = useState<number>(0);
  // Options dynamiques venant de l'API
  const [optionsPlateformes, setOptionsPlateformes] = useState<OptionSimple[]>([]);
  const [optionsDevs, setOptionsDevs] = useState<OptionSimple[]>([]);
  const [optionsEditeurs, setOptionsEditeurs] = useState<OptionSimple[]>([]);
  const [optionsGenres, setOptionsGenres] = useState<OptionSimple[]>([]);

  // Choix multiples (IDs)
  const [listeplatforme, setListePlatforme] = useState<number[]>([]);
  const [listeDev, setListeDev] = useState<number[]>([]);
  const [listeEditeur, setListeEditeur] = useState<number[]>([]);
  const [listeGenre, setListeGenre] = useState<number[]>([]);
  
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    } else {
      // Chargement des plateformes
      axios.get('http://127.0.0.1:3000/api/plateformes', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setOptionsPlateformes(res.data.plateformes))
      .catch(err => console.error("Erreur plateformes:", err));

      // Chargement des genres
      axios.get('http://127.0.0.1:3000/api/types-jeux', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setOptionsGenres(res.data.typeJeux))
      .catch(err => console.error("Erreur genres:", err));

      // Chargement des développeurs
      axios.get('http://127.0.0.1:3000/api/developpeurs/approuves', {
        headers: { Authorization: `Bearer ${token}` } 
      })
      .then(res => {
        const devs = res.data.developpeurs.map((dev: any) => ({ id: dev.id, nom: dev.nom }));
        setOptionsDevs(devs);  
      })
      .catch(err => console.error("Erreur developpeurs:", err));

      // Chargement des éditeurs
      axios.get('http://127.0.0.1:3000/api/editeurs/approuves', {
        headers: { Authorization: `Bearer ${token}` } 
      })
      .then(res => {
        const editeurs = res.data.editeurs.map((ed: any) => ({ id: ed.id, nom: ed.nom }));
        setOptionsEditeurs(editeurs);  
      })
      .catch(err => console.error("Erreur editeurs:", err));

      // Récupération de l'ID utilisateur
      axios.get(`http://127.0.0.1:3000/api/utilisateurs/nom/${nomUser}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setIdUser(res.data.utilisateur.id))
      .catch(err => console.error("Erreur ID utilisateur:", err));
    }
    if(id){
      axios.get(`http://127.0.0.1:3000/api/jeux/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        const jeu = res.data.jeu;
        setNom(jeu.nom);
        setDescription(jeu.description || "");
        setNote(Number(jeu.note));
        setDateSortie(dayjs(jeu.date_de_sortie));
      })
      .catch(err => console.error("Erreur jeu", err));
      axios.get(`http://127.0.0.1:3000/api/developpeurs-jeux/jeu/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        const idsDevs = res.data.developpeurJeu.map((item: {developpeur: number})=> item.developpeur);
        setListeDev(idsDevs);
      })
      .catch(err => console.error("Erreur dev", err));
      axios.get(`http://127.0.0.1:3000/api/editeurs-jeux/jeu/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        const idsEdit = res.data.editeurJeu.map((item: {editeur: number})=> item.editeur);
        setListeEditeur(idsEdit);
      })
      .catch(err => console.error("Erreur Editeur", err));
       axios.get(`http://127.0.0.1:3000/api/plateformes-jeux/jeu/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        const idsPlat = res.data.plateformeJeu.map((item: {plateforme: number})=> item.plateforme);
        setListePlatforme(idsPlat);
      })
      .catch(err => console.error("Erreur plateforme", err));
       axios.get(`http://127.0.0.1:3000/api/types-jeux-jeux/jeu/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        const idsTypes = res.data.typeJeuJeu.map((item: {type_jeu: number})=> item.type_jeu);
        setListeGenre(idsTypes);
      })
      .catch(err => console.error("Erreur type jeu", err));
    }
  }, [isLoggedIn, navigate, token, nomUser]);

  // Handler générique pour les Select multiples
  const handleSelectChange = (
    event: SelectChangeEvent<number[]>, 
    setter: (ids: number[]) => void
  ) => {
    const { target: { value } } = event;
    setter(typeof value === 'string' ? value.split(',').map(Number) : value as number[]);
  };

  // Soumission à l'API
  async function AjouterJeu() {
    axios.post('http://127.0.0.1:3000/api/jeux', {
      "jeu": {
        "nom": nom,
        "description": description.trim() === "" ? null : description,
        "date_de_sortie": datesortie.format('YYYY-MM-DD'),
        "note": 0.0,
        "creer_par": idUser,
        "status": 2,
      },
      "idPlateforme": listeplatforme,
      "idDeveloppeur": listeDev,
      "idEditeur": listeEditeur,
      "idTypeJeu": listeGenre,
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
  async function ModifJeu() {
    axios.put(`http://127.0.0.1:3000/api/jeux/${id}`, {
      "jeu": {
        "nom": nom,
        "description": description.trim() === "" ? null : description,
        "date_de_sortie": datesortie.format('YYYY-MM-DD'),
        "note": note,
        "creer_par": idUser,
        "status": 2,
      },
      "idPlateforme": listeplatforme,
      "idDeveloppeur": listeDev,
      "idEditeur": listeEditeur,
      "idTypeJeu": listeGenre,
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
      const msg = error.response?.data?.message || "Une erreur est survenue lors de la modif";
      setErreurs([msg]);
      setPopupErreur(true);
    });
  }

  // Validation au clic
  const handleValidation = () => {
    const erreursTemp: string[] = [];

    if (!nom.trim()) erreursTemp.push("Le nom du jeu est requis.");
    if (listeplatforme.length === 0) erreursTemp.push("Au moins une plateforme est requise.");
    if (listeDev.length === 0) erreursTemp.push("Au moins un développeur est requis.");
    if (listeEditeur.length === 0) erreursTemp.push("Au moins un éditeur est requis.");
    if (listeGenre.length === 0) erreursTemp.push("Au moins un genre est requis.");
    if (!datesortie || !dayjs(datesortie).isValid()) erreursTemp.push("La date de sortie est invalide.");

    if (erreursTemp.length > 0) {
      setErreurs(erreursTemp);
      setPopupErreur(true);
    } else {
      if(id){
        ModifJeu()
      }
      else{
        AjouterJeu();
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
          {id ? (<>modifier un jeu</>): (<>ajouter un jeu</>)}
        </Typography>

        {/* Stack applique automatiquement un espacement vertical de 24px (spacing 3) entre chaque champ */}
        <Stack spacing={3}>
          
          {/* Nom du jeu */}
          <TextField 
            id="nom" 
            required 
            label="Nom du jeu" 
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

          {/* 1. SELECT : PLATEFORMES */}
          <FormControl fullWidth>
            <InputLabel id="plateformes-label">Plateformes</InputLabel>
            <Select
              labelId="plateformes-label"
              id="select-plateformes"
              multiple
              value={listeplatforme}
              onChange={(e) => handleSelectChange(e as SelectChangeEvent<number[]>, setListePlatforme)}
              input={<OutlinedInput label="Plateformes" />}
              renderValue={(selected) => 
                optionsPlateformes
                  .filter(p => selected.includes(p.id))
                  .map(p => p.nom)
                  .join(', ')
              }
            >
              {optionsPlateformes.map((plat) => (
                <MenuItem key={plat.id} value={plat.id}>
                  <Checkbox checked={listeplatforme.includes(plat.id)} />
                  <ListItemText primary={plat.nom} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Date de sortie */}
          <DatePicker 
            label="Date de sortie" 
            value={datesortie} 
            onChange={(e) => { if (e != null) setDateSortie(e); }} 
            format="YYYY-MM-DD"
            slotProps={{ textField: { fullWidth: true } }}
          />

          {/* 2. SELECT : DÉVELOPPEURS */}
          <FormControl fullWidth>
            <InputLabel id="devs-label">Développeurs</InputLabel>
            <Select
              labelId="devs-label"
              id="select-devs"
              multiple
              value={listeDev}
              onChange={(e) => handleSelectChange(e as SelectChangeEvent<number[]>, setListeDev)}
              input={<OutlinedInput label="Développeurs" />}
              renderValue={(selected) => 
                optionsDevs
                  .filter(d => selected.includes(d.id))
                  .map(d => d.nom)
                  .join(', ')
              }
            >
              {optionsDevs.map((dev) => (
                <MenuItem key={dev.id} value={dev.id}>
                  <Checkbox checked={listeDev.includes(dev.id)} />
                  <ListItemText primary={dev.nom} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* 3. SELECT : ÉDITEURS */}
          <FormControl fullWidth>
            <InputLabel id="editeurs-label">Éditeurs</InputLabel>
            <Select
              labelId="editeurs-label"
              id="select-editeurs"
              multiple
              value={listeEditeur}
              onChange={(e) => handleSelectChange(e as SelectChangeEvent<number[]>, setListeEditeur)}
              input={<OutlinedInput label="Éditeurs" />}
              renderValue={(selected) => 
                optionsEditeurs
                  .filter(e => selected.includes(e.id))
                  .map(e => e.nom)
                  .join(', ')
              }
            >
              {optionsEditeurs.map((edit) => (
                <MenuItem key={edit.id} value={edit.id}>
                  <Checkbox checked={listeEditeur.includes(edit.id)} />
                  <ListItemText primary={edit.nom} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* 4. SELECT : GENRES */}
          <FormControl fullWidth>
            <InputLabel id="genres-label">Genres</InputLabel>
            <Select
              labelId="genres-label"
              id="select-genres"
              multiple
              value={listeGenre}
              onChange={(e) => handleSelectChange(e as SelectChangeEvent<number[]>, setListeGenre)}
              input={<OutlinedInput label="Genres" />}
              renderValue={(selected) => 
                optionsGenres
                  .filter(g => selected.includes(g.id))
                  .map(g => g.nom)
                  .join(', ')
              }
            >
              {optionsGenres.map((genre) => (
                <MenuItem key={genre.id} value={genre.id}>
                  <Checkbox checked={listeGenre.includes(genre.id)} />
                  <ListItemText primary={genre.nom} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Bouton Soumettre */}
          <Button 
            onClick={handleValidation} 
            variant="contained" 
            size="large"
            sx={{ py: 1.5, mt: 2 }}
          >
           {id ? (<>modifier le jeu</>):(<>ajouter le jeu</>)}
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
    {id ? (<>Le jeu a été modifier avec succès ! Redirection en cours...</>):(<>Le jeu a été ajouter avec succès ! Redirection en cours...</>)}
  </Alert>
</Snackbar>
    </Box>
  );
}

export default AjoutModifJeu;