import { useContext, useEffect, useState } from "react";
import { 
    Button, 
    ButtonGroup, 
    Grid, 
    Typography, 
    Tabs, 
    Tab, 
    Box 
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../../contexte/loginContext";
import type { Editeur } from "../../model/editeur";
import type { JeuxVideo } from "../../model/jeuxvideo";
import type { Developpeur } from "../../model/developpeur";

function Admin() {
    const [listeEdit,setListeEdit] = useState<Editeur[]>([]);
    const [listeDev,setListeDev] = useState<Developpeur[]>([]);
    const [listeJeux,setListeJeux] = useState<JeuxVideo[]>([]);
    const {isLoggedIn,token} = useContext(LoginContext);
    const [editSupprime,setEditSupprime] = useState<Editeur>();
    const navigate = useNavigate();
    async function updateStatus(id:number | undefined,nomTab:string){
        axios.put(`http://127.0.0.1:3000/api/${nomTab}/status/${id}`,{
            status: 1
        },{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        }).catch((error)=>{
            console.log(error);
        }).then(()=>{
            regenereListe();
        })
    }
     async function supprimerJeu(id:number){
    axios.delete(`http://127.0.0.1:3000/api/jeux/${id}`,{
        headers:{
                Authorization: `Bearer ${token}`,
            }
        }).catch((error)=>{
            console.log(error);
        }).then(()=>regenereListe())
   }
    async function supprimerDev(id:number){
    axios.delete(`http://127.0.0.1:3000/api/developpeurs/${id}`,{
        headers:{
                Authorization: `Bearer ${token}`,
            }
        }).catch((error)=>{
            console.log(error);
        }).then(()=>{
            regenereListe();
        })
   }
   async function supprimerEdit(id:number){
    axios.delete(`http://127.0.0.1:3000/api/editeurs/${id}`,{
        headers:{
                Authorization: `Bearer ${token}`,
            }
        }).catch((error)=>{
            console.log(error);
        }).then(()=>{
           regenereListe();
        })
   }

    async function regenereListe(){
        axios.get('http://127.0.0.1:3000/api/jeux/attente',{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        })
        .then((response)=> {setListeJeux(response.data.jeux)});
        axios.get('http://127.0.0.1:3000/api/editeurs/attente',{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        })
        .then((response)=> {setListeEdit(response.data.editeurs)});
        axios.get('http://127.0.0.1:3000/api/developpeurs/attente',{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        })
        .then((response)=> {setListeDev(response.data.developpeurs)});
    }
    useEffect(()=>{
    if(!isLoggedIn){
        navigate('/login');
    } else
        regenereListe()
   },[isLoggedIn]);

    // 0 = jeux, 1 = éditeurs, 2 = développeurs
    const [tabIndex, setTabIndex] = useState(0);

    const titles = ['liste des jeux', 'liste des éditeurs', 'liste des développeurs'];

    

    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
        setTabIndex(newValue);
    };

    const getCurrentList = () => {
        if (tabIndex === 0) return listeJeux;
        if (tabIndex === 1) return listeEdit;
        if (tabIndex === 2) return listeDev;
        return [];
    };

    return (
        <Grid 
            container 
            sx={{
                backgroundColor: "white",
                width: "100vw", 
                textAlign: "center",
                minHeight: "100vh",
                justifyContent: "flex-start", 
                alignItems: "center", 
                flexDirection: "column",
                pt: 10 // Padding top pour éviter le chevauchement avec la navbar
            }}
        >
            {/* Titre dynamique */}
            <Grid size={12}>
                <Typography variant="h1" sx={{ color: "black" }}>
                    {titles[tabIndex]}
                </Typography>
            </Grid>

            {/* Barre d'onglets MUI */}
            <Grid size={12} sx={{ mb: 4, width: '100%', display: 'flex', justifyContent: 'center' }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={tabIndex} onChange={handleTabChange} textColor="primary" indicatorColor="primary">
                        <Tab label="JEUX" />
                        <Tab label="ÉDITEURS" />
                        <Tab label="DÉVELOPPEURS" />
                    </Tabs>
                </Box>
            </Grid>
            {tabIndex === 0 ? (<>{getCurrentList().map((item) => (
                <Grid 
                    key={item.id}
                    size={12} 
                    sx={{
                        justifyItems: "center", 
                        alignContent: "center", 
                        border: '1px solid black',
                        maxWidth: '800px',
                        width: '100%',
                        p: 1,
                        mb: 1,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    <Button onClick={() => { navigate(`/jeux/${item.id}`) }}>
                        {item.nom}
                    </Button>
                    
                    <ButtonGroup variant="contained">
                        <Button color="success" onClick={() => updateStatus(item.id, 'jeux')}>
                            accepter
                        </Button>
                        <Button color="error" onClick={() => { supprimerJeu(item.id!) }}>
                            refuser
                        </Button>
                    </ButtonGroup>
                </Grid>
            ))}</>):tabIndex === 1 ? (<>{getCurrentList().map((item) => (
                <Grid 
                    key={item.id}
                    size={12} 
                    sx={{
                        justifyItems: "center", 
                        alignContent: "center", 
                        border: '1px solid black',
                        maxWidth: '800px',
                        width: '100%',
                        p: 1,
                        mb: 1,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    <Button onClick={() => { navigate(`/editeur/${item.id}`) }}>
                        {item.nom}
                    </Button>
                    
                    <ButtonGroup variant="contained">
                        <Button color="success" onClick={() => updateStatus(item.id, 'editeurs')}>
                            accepter
                        </Button>
                        <Button color="error" onClick={() => { supprimerEdit(item.id!) }}>
                            supprimer
                        </Button>
                    </ButtonGroup>
                </Grid>
            ))}</>):tabIndex === 2 ? (<>{getCurrentList().map((item) => (
                <Grid 
                    key={item.id}
                    size={12} 
                    sx={{
                        justifyItems: "center", 
                        alignContent: "center", 
                        border: '1px solid black',
                        maxWidth: '800px',
                        width: '100%',
                        p: 1,
                        mb: 1,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    <Button onClick={() => { navigate(`/dev/${item.id}`) }}>
                        {item.nom}
                    </Button>
                    
                    <ButtonGroup variant="contained">
                        <Button color="success" onClick={() => updateStatus(item.id, 'developpeurs')}>
                            accepter
                        </Button>
                        <Button color="error" onClick={() => { supprimerDev(item.id!) }}>
                            refuser
                        </Button>
                    </ButtonGroup>
                </Grid>
            ))}</>):null}
            {/* Boucle .map() sur les éléments selon l'onglet actif */}
            

            {/* Message si la liste est vide */}
            {getCurrentList().length === 0 && (
                <Grid size={12} sx={{ mt: 2 }}>
                    <Typography variant="h6" sx={{ color: "gray" }}>
                        aucun élément en attente
                    </Typography>
                </Grid>
            )}
        </Grid>
    );
}
export default Admin;