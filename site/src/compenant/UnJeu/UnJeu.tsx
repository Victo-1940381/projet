import { useContext, useEffect, useMemo, useState } from "react";
import type { JeuxVideo } from "../../model/jeuxvideo";
import { useNavigate, useParams } from "react-router-dom";
import { LoginContext } from "../../contexte/loginContext";
import axios from "axios";
import { Box, Button, Grid, List, ListItem, ListItemText, Typography } from "@mui/material";

interface DeveloppeurJeu {
  jeu: number;
  developpeur: number;
}
interface EditeurJeu {
    jeu:number;
    editeur:number
}
interface PlateformeJeu {
    jeu:number;
    plateforme:number
}interface TypeJeu {
    jeu:number;
    type_jeu:number
}
function UnJeu(){
    const[jeu,setJeu] = useState<JeuxVideo>();
    const[listeDev,setListeDev]= useState<Number[]>([]);
    const[listeNomdev,setListeNomDev]= useState<string[]>([]);
    const[listeEdit,setListeEdit]= useState<Number[]>([]);
    const[listeNomEdit,setListeNomEdit]= useState<string[]>([]);
    const[listePlat,setListePlat]= useState<Number[]>([]);
    const[listeNomPlat,setListeNomPlat]= useState<string[]>([]);
    const[listeType,setListeType]= useState<Number[]>([]);
    const[listeNomType,setListeNomType]= useState<string[]>([]);
    const {isLoggedIn,token} = useContext(LoginContext);
    const navigate = useNavigate();
    const { id } = useParams();
       useEffect(()=>{
    if(!isLoggedIn){
        navigate('/login');
    } else{
        axios.get(`http://127.0.0.1:3000/api/jeux/${id}`,{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        })
        .then((response)=> setJeu(response.data.jeu));
        axios.get(`http://127.0.0.1:3000/api/developpeurs-jeux/jeu/${id}`,{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        })
        .then(async(response)=> {
            const items:DeveloppeurJeu[] = response.data.developpeurJeu;
            const ids = items.map((item) =>item.developpeur)
            setListeDev(ids);
            const requetes = ids.map((devId) => 
            axios.get(`http://127.0.0.1:3000/api/developpeurs/${devId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })
        );

        // 3. Attendre que toutes les requêtes soient terminées
        const reponses = await Promise.all(requetes);
        const listeNomsOuDevs = reponses.map((res) => res.data.developpeur.nom);
        listeNomsOuDevs.sort((a,b)=> a.localeCompare(b));
        setListeNomDev(listeNomsOuDevs);
        })
        
         axios.get(`http://127.0.0.1:3000/api/editeurs-jeux/jeu/${id}`,{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        })
        .then(async(response)=> {
            const items:EditeurJeu[] = response.data.editeurJeu;
            const ids = items.map((item) =>item.editeur)
            setListeEdit(ids);
            const requetes = ids.map((editId) => 
            axios.get(`http://127.0.0.1:3000/api/editeurs/${editId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })
        );

        // 3. Attendre que toutes les requêtes soient terminées
        const reponses = await Promise.all(requetes);
        const listeNomsOuEdit = reponses.map((res) => res.data.editeur.nom);
        listeNomsOuEdit.sort((a,b)=> a.localeCompare(b));
        setListeNomEdit(listeNomsOuEdit);
        })
          axios.get(`http://127.0.0.1:3000/api/plateformes-jeux/jeu/${id}`,{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        })
        .then(async(response)=> {
            const items:PlateformeJeu[] = response.data.plateformeJeu;
            const ids = items.map((item) =>item.plateforme)
            setListePlat(ids);
            const requetes = ids.map((platId) => 
            axios.get(`http://127.0.0.1:3000/api/plateformes/${platId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })
        );

        // 3. Attendre que toutes les requêtes soient terminées
        const reponses = await Promise.all(requetes);
        const listeNomsOuPlat = reponses.map((res) => res.data.plateforme.nom);
        listeNomsOuPlat.sort((a,b)=> a.localeCompare(b));
        setListeNomPlat(listeNomsOuPlat);
        })
         axios.get(`http://127.0.0.1:3000/api/types-jeux-jeux/jeu/${id}`,{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        })
        .then(async(response)=> {
            const items:TypeJeu[] = response.data.typeJeuJeu;
            const ids = items.map((item) =>item.type_jeu)
            setListeType(ids);
            const requetes = ids.map((typeId) => 
            axios.get(`http://127.0.0.1:3000/api/types-jeux/${typeId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })
        );

        // 3. Attendre que toutes les requêtes soient terminées
        const reponses = await Promise.all(requetes);
        const listeNomsOuType= reponses.map((res) => res.data.typeJeu.nom);
        listeNomsOuType.sort((a,b)=> a.localeCompare(b));
        setListeNomType(listeNomsOuType);
        })
    }
   },[isLoggedIn]);
  
   
   if(jeu ==null){
        return(
            <Typography variant="h1"  sx={{color:"black"}}>
                    aucun jeux
             </Typography>
        )
    } else{
        const dateapi: Date = new Date(jeu.date_de_sortie);
        const dateFormatee = dateapi.toLocaleDateString('fr-CA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
    return(<>
    <Box sx={{ flexGrow: 1,backgroundColor:"white",width:'100%',height:'100%'}}>
        <Grid container   sx={{justifyContent:"top" ,paddingTop:10 }} >   
        <Button onClick={()=>{navigate(-1)}} sx={{backgroundColor:"red", color:"white"}}>
                    retour
                </Button>
                <Grid size={12} sx={{alignItems:"center" ,justifyContent: "center"  ,textAlign:"center"}}>
                   <Typography variant="h1"  sx={{color:"black"}}>
                   information du jeu
                   </Typography>
            </Grid>
         
                <Grid size={6} sx={{alignItems:"center", justifyContent:"center", textAlign:"right",border:"2px solid black"}}>
                   <Typography variant="h4"  sx={{color:"black"}}>
                    Nom:
                   </Typography>
                </Grid>
                <Grid size={6} sx={{alignItems:"center" ,justifyContent:"center" , textAlign:"left",border:"2px solid black"}} >
                   <Typography variant="h4"  sx={{color:"black"}}>
                    {jeu.nom}
                   </Typography>
                  
                </Grid>
                {jeu?.description && (<>
                 <Grid size={6} sx={{alignItems:"center", justifyContent:"center", textAlign:"right",border:"2px solid black"}}>
                   <Typography variant="h4"  sx={{color:"black"}}>
                    Description:
                   </Typography>
                </Grid>
                <Grid size={6} sx={{alignItems:"center" ,justifyContent:"center" , textAlign:"left",border:"2px solid black"}} >
                   <Typography variant="h4"  sx={{color:"black"}}>
                    {jeu.description}
                   </Typography>
                  
                </Grid></>)}
                 <Grid size={6} sx={{alignItems:"center", justifyContent:"center",  textAlign:"right",border:"2px solid black"}}  >
                   <Typography variant="h4"  sx={{color:"black"}}>
                    Plateformes:
                   </Typography>
                   </Grid>
                   <Grid size={6} sx={{alignItems:"center", justifyContent:"center",  textAlign:"left",border:"2px solid black"}}  >
                   <List>
                    {listeNomPlat.map((plateform,index)=>(
                        <ListItem key={index} sx={{color:"black"}}>
                            <ListItemText disableTypography primary={<Typography variant="h5"  sx={{color:"black"}}>- {plateform}</Typography>}/>
                        </ListItem>
                    ))}
                   </List>
                   </Grid>
                   <Grid size={6} sx={{alignItems:"center", justifyContent:"center" ,textAlign:"right",border:"2px solid black"}}>
                        <Typography variant="h4" sx={{color:"black"}}>
                            date de sortie:
                        </Typography>
                   </Grid>
                   <Grid size={6} sx={{alignItems:"center" ,justifyContent:"center" ,textAlign:"left",border:"2px solid black"}}>
                        <Typography variant="h4" sx={{color:"black"}}>
                            {dateFormatee}
                        </Typography>
                   </Grid>
                   <Grid size={6} sx={{alignItems:"center", justifyContent:"center", textAlign:"right",border:"2px solid black"}}>
                    <Typography variant="h4" sx={{color:"black"}}>
                        Developpeurs:
                    </Typography>
                   </Grid>
                   <Grid size={6} sx={{alignItems:"center", justifyContent:"center", textAlign:"left",border:"2px solid black"}}>
                        <List>
                    {listeNomdev.map((developpeur,index)=>(
                        <ListItem key={index} sx={{color:"black"}}>
                            <ListItemText disableTypography primary={<Typography variant="h5"  sx={{color:"black"}}>- {developpeur}</Typography>}/>
                        </ListItem>
                    ))}
                   </List>
                   </Grid>
                    <Grid size={6}sx={{ alignItems:"center", justifyContent:"center", textAlign:"right",border:"2px solid black"}}>
                        <Typography variant="h4" sx={{color:"black"}}>
                            Editeurs:
                        </Typography>
                    </Grid>
                    <Grid size={6} sx={{alignItems:"center", justifyContent:"center" ,textAlign:"left",border:"2px solid black"}}>
                         <List>
                    {listeNomEdit.map((editeur,index)=>(
                        <ListItem key={index} sx={{color:"black"}}>
                            <ListItemText disableTypography primary={<Typography variant="h5"  sx={{color:"black"}}>- {editeur}</Typography>}/>
                        </ListItem>
                    ))}
                   </List>
                    </Grid>
                    <Grid size={6} sx={{alignItems:"center" ,justifyContent:"center", textAlign:"right",border:"2px solid black"}}>
                        <Typography variant="h4" sx={{color:"black"}}>
                           Types de jeux:
                        </Typography>
                    </Grid>
                    <Grid size={6} sx={{alignItems:"center", justifyContent:"center", textAlign:"left",border:"2px solid black"}}>
                        <List>
                    {listeNomType.map((genre,index)=>(
                        <ListItem key={index} sx={{color:"black"}}>
                            <ListItemText disableTypography primary={<Typography variant="h5"  sx={{color:"black"}}>- {genre}</Typography>}/>
                        </ListItem>
                    ))}
                   </List>
                    </Grid>
                    <Grid size={6} sx={{alignItems:"center" ,justifyContent:"center" ,textAlign:"right",border:"2px solid black"}}>
                        <Typography variant="h4" sx={{color:"black"}}>
                           note (sur 5): 
                        </Typography>
                    </Grid>
                    <Grid size={6}sx={{ alignItems:"center", justifyContent:"center", textAlign:"left",border:"2px solid black"}}>
                        <Typography variant="h4" sx={{color:"black"}}>
                            {jeu.note}
                        </Typography>
                    </Grid>
                    </Grid>
    </Box>
    </>)
}
}
export default UnJeu;