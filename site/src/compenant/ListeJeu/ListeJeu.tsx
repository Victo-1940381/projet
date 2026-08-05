import axios from "axios";
import { useContext, useEffect, useState, useMemo } from "react";
import type { JeuxVideo } from "../../model/jeuxvideo";
import { 
  Box, 
  Button, 
  ButtonGroup, 
  Dialog, 
  DialogActions, 
  DialogContent, 
  DialogContentText, 
  DialogTitle, 
  Grid, 
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack
} from "@mui/material";
import { LoginContext } from "../../contexte/loginContext";
import { useNavigate } from "react-router-dom";

interface OptionSimple {
  id: number;
  nom: string;
}

function ListeJeux() {
    const [listejeux, setListejeux] = useState<JeuxVideo[]>([]);
    const { isLoggedIn, token, isAdmin } = useContext(LoginContext);
    const [popup, setPopup] = useState(false);
    const [popuperreur, setPopupErreur] = useState(false);
    const [erreur, setErreur] = useState("");
    const [jeuxSupprime, setJeuxSupprime] = useState<JeuxVideo>();
    const navigate = useNavigate();

    // 1. Options pour les menus déroulants
    const [optionsDevs, setOptionsDevs] = useState<OptionSimple[]>([]);
    const [optionsEditeurs, setOptionsEditeurs] = useState<OptionSimple[]>([]);
    const [optionsPlateformes, setOptionsPlateformes] = useState<OptionSimple[]>([]);
    const [optionsTypes, setOptionsTypes] = useState<OptionSimple[]>([]);

    // 2. Valeurs sélectionnées dans les Selects (0 = Aucun)
    const [devSelectionne, setDevSelectionne] = useState<string>("");
    const [editeurSelectionne, setEditeurSelectionne] = useState<string>("");
    const [plateformeSelectionnee, setPlateformeSelectionnee] = useState<string>("");
    const [typeSelectionne, setTypeSelectionne] = useState<string>("");

    // 3. Tableaux des IDs de jeux valides pour CHAQUE filtre (null = filtre inactif)
    const [idsJeuxDev, setIdsJeuxDev] = useState<number[] | null>(null);
    const [idsJeuxEditeur, setIdsJeuxEditeur] = useState<number[] | null>(null);
    const [idsJeuxPlateforme, setIdsJeuxPlateforme] = useState<number[] | null>(null);
    const [idsJeuxType, setIdsJeuxType] = useState<number[] | null>(null);

    async function ChercherJeu() {
        axios.get('http://127.0.0.1:3000/api/jeux/approuves', {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then((response) => { setListejeux(response.data.jeux) });
    }

    useEffect(() => {
        if (!isLoggedIn) {
            navigate('/login');
        } else {
            ChercherJeu();

            const headers = { Authorization: `Bearer ${token}` };

            // Chargement de toutes les options de filtres
            axios.get('http://127.0.0.1:3000/api/developpeurs/approuves', { headers })
                .then(res => setOptionsDevs(res.data.developpeurs)).catch(console.error);

            axios.get('http://127.0.0.1:3000/api/editeurs/approuves', { headers })
                .then(res => setOptionsEditeurs(res.data.editeurs)).catch(console.error);

            axios.get('http://127.0.0.1:3000/api/plateformes', { headers })
                .then(res => setOptionsPlateformes(res.data.plateformes)).catch(console.error);

            axios.get('http://127.0.0.1:3000/api/types-jeux', { headers })
                .then(res => setOptionsTypes(res.data.typeJeux)).catch(console.error);
        }
    }, [isLoggedIn]);

    // Handlers pour chaque filtre
    const handleChangerDev = (nom: string) => {
        setDevSelectionne(nom);
        if (nom.trim() === "") { setIdsJeuxDev(null); return; }
        axios.get(`http://127.0.0.1:3000/api/jeux/developpeur/${nom}`, { headers: { Authorization: `Bearer ${token}` } })
            .then(res => setIdsJeuxDev(res.data.jeux?.map((i: {id_jeu: number}) =>  i.id_jeu) ?? []));
    };

    const handleChangerEditeur = (nom: string) => {
        setEditeurSelectionne(nom);
        if (nom.trim() === "") { setIdsJeuxEditeur(null); return; }
        axios.get(`http://127.0.0.1:3000/api/jeux/editeur/${nom}`, { headers: { Authorization: `Bearer ${token}` } })
            .then(res => setIdsJeuxEditeur(res.data.jeux?.map((i: {id_jeu: number}) =>  i.id_jeu) ?? []));
    };

    const handleChangerPlateforme = (nom: string) => {
        setPlateformeSelectionnee(nom);
        if (nom.trim() === "") { setIdsJeuxPlateforme(null); return; }
        axios.get(`http://127.0.0.1:3000/api/jeux/plateforme/${nom}`, { headers: { Authorization: `Bearer ${token}` } })
            .then(res => setIdsJeuxPlateforme(res.data.jeux?.map((i: {id_jeu: number}) =>  i.id_jeu) ?? []));
    };

    const handleChangerType = (nom: string) => {
        setTypeSelectionne(nom);
        if (nom.trim() === "") { setIdsJeuxType(null); return; }
        axios.get(`http://127.0.0.1:3000/api/jeux/genre/${nom}`, { headers: { Authorization: `Bearer ${token}` } })
            .then(res => setIdsJeuxType(res.data.jeux?.map((i: {id_jeu: number}) =>  i.id_jeu) ?? []));
    };

    // COMBINAISON DES FILTRES
    const jeuxAffiches = useMemo(() => {
        return listejeux.filter(jeu => {
            const passeDev = idsJeuxDev === null || idsJeuxDev.includes(jeu.id!);
            const passeEditeur = idsJeuxEditeur === null || idsJeuxEditeur.includes(jeu.id!);
            const passePlateforme = idsJeuxPlateforme === null || idsJeuxPlateforme.includes(jeu.id!);
            const passeType = idsJeuxType === null || idsJeuxType.includes(jeu.id!);

            // Le jeu doit respecter TOUS les filtres actifs
            return passeDev && passeEditeur && passePlateforme && passeType;
        });
    }, [listejeux, idsJeuxDev, idsJeuxEditeur, idsJeuxPlateforme, idsJeuxType]);

    async function supprimerJeu(id: number) {
        axios.delete(`http://127.0.0.1:3000/api/jeux/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
        .catch((error) => {
            console.log(error);
            setErreur(error.response?.data?.error || "Erreur de suppression");
            setPopupErreur(true);
        })
        .then(() => {
            axios.get('http://127.0.0.1:3000/api/jeux/', {
                headers: { Authorization: `Bearer ${token}` }
            })
            .then((reponse) => {
                setListejeux(reponse.data.jeux);
            });
        });
    }

    return (
        <Grid container sx={{
            backgroundColor: "black",
            width: "100%", 
            maxWidth: "100%",        // <-- Empêche de dépasser du viewport
            overflowX: "hidden",
            textAlign: "center",
            minHeight: "100vh",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "rows",
            backgroundImage: `linear-gradient(rgba(15,23,42,0.85), rgba(15,23,42,0.95)), url('/jeux.png')`,
            backgroundSize: 'auto',
            backgroundPosition: 'center',
            backgroundRepeat: 'repeat',
            backgroundAttachment: 'fixed',
            pt: 10,
            pb: 6
        }}>
           
            <Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end", mb: 2, alignItems: "center" }}>
                <Button 
                    variant="contained" 
                    color="success" 
                    size="large"
                    sx={{ marginRight: "16px" }}
                    onClick={() => navigate('/jeux/ajout')}
                >
                    Ajouter un jeu
                </Button>
            </Box>

            <Grid size={12}>
                <Typography variant="h1" sx={{ color: "white", mb: 3 }}>
                    liste des jeux
                </Typography>
            </Grid>

            {/* BARRE DE FILTRES EN STACK (horizontal sur PC, vertical sur mobile) */}
            <Stack 
                direction={{ xs: 'column', sm: 'row' }} 
                spacing={2} 
                sx={{ mb: 4, width: '90%', maxWidth: '1000px', backgroundColor: 'white', p: 2, borderRadius: 2 }}
            >
                {/* 1. Développeurs */}
                <FormControl fullWidth size="small">
                    <InputLabel id="dev-label">Développeur</InputLabel>
                    <Select
                        labelId="dev-label"
                        value={devSelectionne}
                        label="Développeur"
                        onChange={(e) => handleChangerDev(e.target.value)}
                    >
                        <MenuItem value={""}>Tous</MenuItem>
                        {optionsDevs.map(dev => <MenuItem key={dev.id} value={dev.nom}>{dev.nom}</MenuItem>)}
                    </Select>
                </FormControl>

                {/* 2. Éditeurs */}
                <FormControl fullWidth size="small">
                    <InputLabel id="editeur-label">Éditeur</InputLabel>
                    <Select
                        labelId="editeur-label"
                        value={editeurSelectionne}
                        label="Éditeur"
                        onChange={(e) => handleChangerEditeur(e.target.value)}
                    >
                        <MenuItem value={""}>Tous</MenuItem>
                        {optionsEditeurs.map(ed => <MenuItem key={ed.id} value={ed.nom}>{ed.nom}</MenuItem>)}
                    </Select>
                </FormControl>

                {/* 3. Plateformes */}
                <FormControl fullWidth size="small">
                    <InputLabel id="plateforme-label">Plateforme</InputLabel>
                    <Select
                        labelId="plateforme-label"
                        value={plateformeSelectionnee}
                        label="Plateforme"
                        onChange={(e) => handleChangerPlateforme(e.target.value)}
                    >
                        <MenuItem value={""}>Toutes</MenuItem>
                        {optionsPlateformes.map(plat => <MenuItem key={plat.id} value={plat.nom}>{plat.nom}</MenuItem>)}
                    </Select>
                </FormControl>

                {/* 4. Type de jeu */}
                <FormControl fullWidth size="small">
                    <InputLabel id="type-label">Genre</InputLabel>
                    <Select
                        labelId="type-label"
                        value={typeSelectionne}
                        label="Genre"
                        onChange={(e) => handleChangerType(e.target.value)}
                    >
                        <MenuItem value={""}>Tous</MenuItem>
                        {optionsTypes.map(t => <MenuItem key={t.id} value={t.nom}>{t.nom}</MenuItem>)}
                    </Select>
                </FormControl>
            </Stack>

            {/* LISTE DES JEUX FILTRÉS */}
            {jeuxAffiches.length === 0 ? (
                <Grid size={12}>
                <Typography variant="h5" sx={{ color: "white", mt: 4 }}>
                    Aucun jeu ne correspond à ces critères.
                </Typography>
                </Grid>
            ) : (
                jeuxAffiches.map(jeux => (
                    <Grid key={jeux.id} size={12} sx={{ justifyContentItems: "center", alignContent: "center", border: '1px solid black', my: 1, p: 1, width: "80%" }}>
                        <Button onClick={() => { navigate(`/jeux/${jeux.id}`) }}>
                            {jeux.nom}
                        </Button>
                        <ButtonGroup variant="contained">
                            <Button color="success" onClick={() => { navigate(`/jeux/modif/${jeux.id}`) }}>
                                modifier
                            </Button>
                            {isAdmin && (
                                <Button color="error" onClick={() => { setJeuxSupprime(jeux); setPopup(true); }}>
                                    supprimer
                                </Button>
                            )}
                        </ButtonGroup>
                    </Grid>
                ))
            )}

            {/* DIALOGUES */}
            <Dialog open={popup} onClose={() => { setPopup(false) }}>
                <DialogTitle id="titre-popup">{"supprimer le jeu"}</DialogTitle>
                <DialogContent>
                    <DialogContentText id="texte-popup">
                        voulez vous supprimer le jeux {jeuxSupprime?.nom} ?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => { setPopup(false); if (jeuxSupprime) supprimerJeu(jeuxSupprime.id!); }} autoFocus>oui</Button>
                    <Button onClick={() => { setPopup(false) }}>non</Button>
                </DialogActions>
            </Dialog>

            <Dialog open={popuperreur} onClose={() => { setPopupErreur(false) }}>
                <DialogTitle id="titre-popup">erreur en supprimant le jeu</DialogTitle>
                <DialogContent>
                    <DialogContentText id="texte-popup">
                        {erreur}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => { setPopupErreur(false) }} autoFocus>OK</Button>
                </DialogActions>
            </Dialog>
        </Grid>
    );
}

export default ListeJeux;