import { useContext, useEffect, useState } from "react";
import type { JeuxVideo } from "../../model/jeuxvideo";
import { useNavigate, useParams } from "react-router-dom";
import { LoginContext } from "../../contexte/loginContext";
import axios from "axios";
import { Box, Button, Grid, List, ListItem, ListItemText, Typography } from "@mui/material";
import type { Developpeur } from "../../model/developpeur";

interface DeveloppeurJeu {
  jeu: number;
  developpeur: number;
}

function UnDev(){
    const[dev,setDev] = useState<Developpeur>();
    const[listeJeu,setListeJeu]= useState<Number[]>([]);
    const[listeNomJeu,setListeNomJeu]= useState<String[]>([]);
    const {isLoggedIn,token} = useContext(LoginContext);
    const navigate = useNavigate();
    const { id } = useParams();
       useEffect(()=>{
    if(!isLoggedIn){
        navigate('/login');
    } else{
        axios.get(`http://127.0.0.1:3000/api/developpeurs/${id}`,{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        })
        .then((response)=> setDev(response.data.developpeur));
        axios.get(`http://127.0.0.1:3000/api/developpeurs-jeux/developpeur/${id}`,{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        })
        .then(async(response)=> {
            const items:DeveloppeurJeu[] = response.data.developpeurJeu;
            const ids = items.map((item) =>item.jeu)
            setListeJeu(ids);
            const requetes = ids.map((jeuId) => 
            axios.get(`http://127.0.0.1:3000/api/jeux/${jeuId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })
        );

        // 3. Attendre que toutes les requêtes soient terminées
        const reponses = await Promise.all(requetes);
        const listeNomsOuJeux = reponses.map((res) => res.data.jeu.nom);
        listeNomsOuJeux.sort((a,b)=> a.localeCompare(b));
        setListeNomJeu(listeNomsOuJeux);
        })
        
        
    }
   },[isLoggedIn]);
   if(dev ==null){
        return(
            <Typography variant="h1"  sx={{color:"black"}}>
                    aucun developpeur
             </Typography>
        )
    }
    return(<>
    <Box sx={{ flexGrow: 1,backgroundColor:"white",width:'100%',height:'100%'}}>
        <Grid container   sx={{justifyContent:"top" ,paddingTop:10 }} >   
        <Button onClick={()=>{navigate(-1)}} sx={{backgroundColor:"red", color:"white"}}>
                    retour
                </Button>
                <Grid size={12} sx={{alignItems:"center" ,justifyContent: "center"  ,textAlign:"center"}}>
                   <Typography variant="h1"  sx={{color:"black"}}>
                   information du developpeur
                   </Typography>
            </Grid>
         
                <Grid size={6} sx={{alignItems:"center", justifyContent:"center", textAlign:"right",border:"2px solid black"}}>
                   <Typography variant="h4"  sx={{color:"black"}}>
                    Nom:
                   </Typography>
                </Grid>
                <Grid size={6} sx={{alignItems:"center" ,justifyContent:"center" , textAlign:"left",border:"2px solid black"}} >
                   <Typography variant="h4"  sx={{color:"black"}}>
                    {dev.nom}
                   </Typography>
                  
                </Grid>
                  {dev?.description && (<>
                 <Grid size={6} sx={{alignItems:"center", justifyContent:"center", textAlign:"right",border:"2px solid black"}}>
                   <Typography variant="h4"  sx={{color:"black"}}>
                    Description:
                   </Typography>
                </Grid>
                <Grid size={6} sx={{alignItems:"center" ,justifyContent:"center" , textAlign:"left",border:"2px solid black"}} >
                   <Typography variant="h4"  sx={{color:"black"}}>
                    {dev.description}
                   </Typography>
                  
                </Grid></>)}
                <Grid size={6} sx={{alignItems:"center", justifyContent:"center", textAlign:"right",border:"2px solid black"}}>
                   <Typography variant="h4"  sx={{color:"black"}}>
                    Annee de fondation:
                   </Typography>
                </Grid>
                <Grid size={6} sx={{alignItems:"center" ,justifyContent:"center" , textAlign:"left",border:"2px solid black"}} >
                   <Typography variant="h4"  sx={{color:"black"}}>
                    {dev.annee_fondation}
                   </Typography>
                  
                </Grid>
                {dev?.lieu_siege_social && (<>
                 <Grid size={6} sx={{alignItems:"center", justifyContent:"center", textAlign:"right",border:"2px solid black"}}>
                   <Typography variant="h4"  sx={{color:"black"}}>
                    Lieu de siège social:
                   </Typography>
                </Grid>
                <Grid size={6} sx={{alignItems:"center" ,justifyContent:"center" , textAlign:"left",border:"2px solid black"}} >
                   <Typography variant="h4"  sx={{color:"black"}}>
                    {dev.lieu_siege_social}
                   </Typography>
                  
                </Grid></>)}
                  <Grid size={6} sx={{alignItems:"center", justifyContent:"center",  textAlign:"right",border:"2px solid black"}}  >
                   <Typography variant="h4"  sx={{color:"black"}}>
                    jeux developpé par {dev.nom}:
                   </Typography>
                   </Grid>
                   <Grid size={6} sx={{alignItems:"center", justifyContent:"center",  textAlign:"left",border:"2px solid black"}}  >
                   <List>
                    {listeNomJeu.map((jeu,index)=>(
                        <ListItem key={index} sx={{color:"black"}}>
                            <ListItemText disableTypography primary={<Typography variant="h5"  sx={{color:"black"}}>- {jeu}</Typography>}/>
                        </ListItem>
                    ))}
                   </List>
                   </Grid>
                    </Grid>
    </Box>
    </>)

}
export default UnDev;