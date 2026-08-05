import axios from "axios";
import { useContext, useEffect, useMemo, useState } from "react";
import { Box, Button, ButtonGroup, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, FormControl, Grid, InputLabel, MenuItem, Select, Stack, Typography } from "@mui/material";
import { LoginContext } from "../../contexte/loginContext";
import { useNavigate } from "react-router-dom";
import type { Developpeur } from "../../model/developpeur";
export const INTERVALLES_ANNEES = [
  { label: "Tous", debut: "", fin: "" },
  { label: "Avant 1980", debut: 0, fin: 1979 },
  { label: "1980 - 1989", debut: 1980, fin: 1989 },
  { label: "1990 - 1999", debut: 1990, fin: 1999 },
  { label: "2000 - 2009", debut: 2000, fin: 2009 },
  { label: "2010 - 2019", debut: 2010, fin: 2019 },
  { label: "2020 à aujourd'hui", debut: 2020, fin:  new Date().getFullYear()}
];
function ListeDev() {
    const [listedev,setListedev] = useState<Developpeur[]>([]);
    const [intervalleIndex, setIntervalleIndex] = useState<number | "">("");
    const {isLoggedIn,token,isAdmin} = useContext(LoginContext);
    const [popup,setPopup] = useState(false);
    const [popuperreur,setPopupErreur] = useState(false);
    const [erreur,setErreur]= useState("");
    const [devSupprime,setDevSupprime] = useState<Developpeur>();
    const navigate = useNavigate();
   useEffect(()=>{
    if(!isLoggedIn){
        navigate('/login');
    } else{
        axios.get('http://127.0.0.1:3000/api/developpeurs/approuves',{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        })
        .then((response)=> {setListedev(response.data.developpeurs)});

    }
   },[isLoggedIn]);
   // Filtrage dynamique avec useMemo
    const devAffiches = useMemo(() => {
        if (intervalleIndex === "" || intervalleIndex === 0) {
            return listedev;
        }

        const tranche = INTERVALLES_ANNEES[intervalleIndex];
        return listedev.filter(dev => {
            // Remplacez 'anneeCreation' par la propriété réelle de votre modèle Developpeur
            const annee = dev.annee_fondation; 
            return annee >= (tranche.debut as number) && annee <= (tranche.fin as number);
        });
    }, [listedev, intervalleIndex]);
   async function supprimerDev(id:number){
    axios.delete(`http://127.0.0.1:3000/api/developpeurs/${id}`,{
        headers:{
                Authorization: `Bearer ${token}`,
            }
        }).catch((error)=>{
            console.log(error);
            setErreur(error.response.data.error);
            setPopupErreur(true);
        }).then(()=>{
            axios.get('http://127.0.0.1:3000/api/developpeurs/',{
            headers:{
                Authorization: `Bearer ${token}`,
            }}).then((reponse)=>{
                setListedev(reponse.data.developpeurs)
            })
        })
   }

   return (
    
        <Grid container   sx={{backgroundColor:"white",
        width:"100%",
        paddingTop:10,
        flexgrow:1,
         textAlign:"center",
         minHeight: "100vh",
         justifyContent:"center" ,
         alignItems:"center" ,
         flexDirection:"rows",
          backgroundImage: `linear-gradient(rgba(15,23,42,0.85), rgba(15,23,42,0.95)), url('/dev.jpg')`,
            backgroundSize: 'auto',
            backgroundPosition: 'center',
            backgroundRepeat: 'repeat',
            backgroundAttachment: 'fixed',
         }}>
             <Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end", mb: 2, alignItems: "flex-start" }}>
                <Button 
                    variant="contained" 
                    color="success" 
                    size= "large"
                    sx={{ marginRight: "16px",  }}
                    onClick={() => navigate('/dev/ajout')}
                >
                    Ajouter un développeur
                </Button>
            </Box>
            <Grid size={12}>
    <Typography variant="h1" sx={{ color: "white", mb: 3 }}>
        liste des developpeurs
    </Typography>
</Grid>

{/* MENU DÉROULANT DES ANNEES */}
<Stack
sx={{ 
    direction:"row",
    justifyContent:"center" ,
     mb: 4, width: '90%', maxWidth: '400px', backgroundColor: 'white', p: 2, borderRadius: 2 }}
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

{/* LISTE DES DÉVELOPPEURS FILTRÉS */}
{devAffiches.length === 0 ? (
    <Grid size={12}>
    <Typography variant="h5" sx={{ color: "white" }}>
        Aucun développeur ne correspond à ce critère.
    </Typography>
    </Grid>
) : (
    devAffiches.map(dev => (
        <Grid key={dev.id} size={12} sx={{ justifyItems: "center", alignContent: "center", border: '1px solid black', my: 1, p: 1, width: "80%" }}>
            <Button onClick={() => navigate(`/dev/${dev.id}`)}>
                {dev.nom}
            </Button>
            <ButtonGroup variant="contained">
                <Button color="success" onClick={() => navigate(`/dev/modif/${dev.id}`)}>
                    modifier
                </Button>
                {isAdmin && (
                    <Button color="error" onClick={() => { setDevSupprime(dev); setPopup(true); }}>
                        supprimer
                    </Button>
                )}
            </ButtonGroup>
        </Grid>
    ))
)}
        
             <Dialog open={popup} onClose={() =>{setPopup(false)}}>
                    <DialogTitle id="titre-popup">
                        {"supprimer le developpeur"}
                    </DialogTitle>
                    <DialogContent>
                        <DialogContentText id="texte-popup">
                            voulez vous supprimer le jeux {devSupprime?.nom} ?
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() =>{setPopup(false),supprimerDev(devSupprime?.id!)}} autoFocus>oui</Button>
                        <Button onClick={() =>{setPopup(false)}}>non</Button>
                    </DialogActions>
                </Dialog>
                 <Dialog open={popuperreur} onClose={() =>{setPopupErreur(false)}}>
                    <DialogTitle id="titre-popup">
                        erreur en supprmant le jeu
                    </DialogTitle>
                    <DialogContent>
                        <DialogContentText id="texte-popup">
                           {erreur}
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() =>{setPopupErreur(false)}} autoFocus>OK</Button>
                    </DialogActions>
                </Dialog>
        </Grid>
               
        
   )
}
export default ListeDev;