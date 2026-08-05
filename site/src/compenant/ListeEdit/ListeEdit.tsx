import axios from "axios";
import { useContext, useEffect, useMemo, useState } from "react";
import { 
  Box, 
  Button, 
  ButtonGroup, 
  Dialog, 
  DialogActions, 
  DialogContent, 
  DialogContentText, 
  DialogTitle, 
  FormControl, 
  Grid, 
  InputLabel, 
  MenuItem, 
  Select, 
  Stack, 
  Typography 
} from "@mui/material";
import { LoginContext } from "../../contexte/loginContext";
import { useNavigate } from "react-router-dom";
import type { Editeur } from "../../model/editeur";

export const INTERVALLES_ANNEES = [
  { label: "Tous", debut: "", fin: "" },
  { label: "Avant 1980", debut: 0, fin: 1979 },
  { label: "1980 - 1989", debut: 1980, fin: 1989 },
  { label: "1990 - 1999", debut: 1990, fin: 1999 },
  { label: "2000 - 2009", debut: 2000, fin: 2009 },
  { label: "2010 - 2019", debut: 2010, fin: 2019 },
  { label: "2020 à aujourd'hui", debut: 2020, fin: new Date().getFullYear() }
];

function ListeEdit() {
    const [listeEdit, setListeEdit] = useState<Editeur[]>([]);
    const [intervalleIndex, setIntervalleIndex] = useState<number | "">("");
    const { isLoggedIn, token, isAdmin } = useContext(LoginContext);
    const [popup, setPopup] = useState(false);
    const [popuperreur, setPopupErreur] = useState(false);
    const [erreur, setErreur] = useState("");
    const [editSupprime, setEditSupprime] = useState<Editeur>();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoggedIn) {
            navigate('/login');
        } else {
            axios.get('http://127.0.0.1:3000/api/editeurs/approuves', {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })
            .then((response) => { setListeEdit(response.data.editeurs); });
        }
    }, [isLoggedIn]);

    // Filtrage dynamique avec useMemo
    const editeursAffiches = useMemo(() => {
        if (intervalleIndex === "" || intervalleIndex === 0) {
            return listeEdit;
        }

        const tranche = INTERVALLES_ANNEES[intervalleIndex];
        return listeEdit.filter(edit => {
            const annee = edit.annee_fondation; 
            return annee >= (tranche.debut as number) && annee <= (tranche.fin as number);
        });
    }, [listeEdit, intervalleIndex]);

    async function supprimerEdit(id: number) {
        axios.delete(`http://127.0.0.1:3000/api/editeurs/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }).catch((error) => {
            console.log(error);
            setErreur(error.response?.data?.error || "Erreur de suppression");
            setPopupErreur(true);
        }).then(() => {
            axios.get('http://127.0.0.1:3000/api/editeurs/', {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            }).then((reponse) => {
                setListeEdit(reponse.data.editeurs);
            });
        });
    }

    return (
        <Grid container sx={{
            backgroundColor: "white",
            width: "100vw", 
            paddingTop: 10,
            flexGrow: 1,
            textAlign: "center",
            minHeight: "100vh",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "rows",
            backgroundImage: `linear-gradient(rgba(15,23,42,0.85), rgba(15,23,42,0.95)), url('/editeur.jpg')`,
            backgroundSize: 'auto',
            backgroundPosition: 'center',
            backgroundRepeat: 'repeat',
            backgroundAttachment: 'fixed',
        }}>
            <Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end", mb: 2, alignItems: "flex-start" }}>
                <Button 
                    variant="contained" 
                    color="success" 
                    size="large"
                    sx={{ marginRight: "16px" }}
                    onClick={() => navigate('/editeur/ajout')}
                >
                    Ajouter un editeur
                </Button>
            </Box>

            <Grid size={12}>
                <Typography variant="h1" sx={{ color: "white", mb: 3 }}>
                    liste des editeurs
                </Typography>
            </Grid>

            {/* MENU DÉROULANT DES ANNÉES */}
            <Stack
                sx={{ 
                    direction: "row",
                    justifyContent: "center",
                    mb: 4, 
                    width: '90%', 
                    maxWidth: '400px', 
                    backgroundColor: 'white', 
                    p: 2, 
                    borderRadius: 2 
                }}
            >
                <FormControl fullWidth size="small">
                    <InputLabel id="annee-label">Année de création</InputLabel>
                    <Select
                        labelId="annee-label"
                        value={intervalleIndex}
                        label="Année de création"
                        onChange={(e) => setIntervalleIndex(e.target.value as number)}
                    >
                        {INTERVALLES_ANNEES.map((option, index) => (
                            <MenuItem key={index} value={index}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Stack>

            {/* LISTE DES ÉDITEURS FILTRÉS */}
            {editeursAffiches.length === 0 ? (
                <Grid size={12}>
                <Typography variant="h5" sx={{ color: "white"}}>
                    Aucun éditeur ne correspond à ce critère.
                </Typography>
                </Grid>
            ) : (
                editeursAffiches.map(edit => (
                    <Grid key={edit.id} size={12} sx={{ justifyItems: "center", alignContent: "center", border: '1px solid black', my: 1, p: 1, width: "80%" }}>
                        <Button onClick={() => navigate(`/editeur/${edit.id}`)}>
                            {edit.nom}
                        </Button>
                        <ButtonGroup variant="contained">
                            <Button color="success" onClick={() => navigate(`/editeur/modif/${edit.id}`)}>
                                modifier
                            </Button>
                            {isAdmin && (
                                <Button color="error" onClick={() => { setEditSupprime(edit); setPopup(true); }}>
                                    supprimer
                                </Button>
                            )}
                        </ButtonGroup>
                    </Grid>
                ))
            )}

            {/* DIALOGUES */}
            <Dialog open={popup} onClose={() => setPopup(false)}>
                <DialogTitle id="titre-popup">
                    {"supprimer l'editeur"}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="texte-popup">
                        voulez vous supprimer l'editeur {editSupprime?.nom} ?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => { setPopup(false); if (editSupprime) supprimerEdit(editSupprime.id!); }} autoFocus>oui</Button>
                    <Button onClick={() => setPopup(false)}>non</Button>
                </DialogActions>
            </Dialog>

            <Dialog open={popuperreur} onClose={() => setPopupErreur(false)}>
                <DialogTitle id="titre-popup">
                    erreur en supprimant l'editeur
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="texte-popup">
                        {erreur}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setPopupErreur(false)} autoFocus>OK</Button>
                </DialogActions>
            </Dialog>
        </Grid>
    );
}

export default ListeEdit;