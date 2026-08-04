import { useContext, useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { Button,  Grid, TextField, Typography } from "@mui/material";
import { LoginContext } from "../../contexte/loginContext";
import axios from "axios";
function AjoutCompte() {
    const [nom, setNom] = useState('');
    const [password, setPassword] = useState('');
    const [erreur, setErreur]= useState('');
    const navigate = useNavigate();
    const {login, isLoggedIn} = useContext(LoginContext);

    async function ajoutercompte(nom:string,password:string){
        await axios.post('http://127.0.0.1:3000/api/utilisateurs', {
            nom: nom,
            mot_de_passe: password,
            admin: false
        })
        .then((response) => {
          setErreur('');
          navigate('/login');
        }).catch(() => setErreur('erreur lors de la creation du compte'));
    }
    
    useEffect(() => {
        if (isLoggedIn){
            navigate('/');
        }
    }, [isLoggedIn]);
    if(erreur){
        console.log(erreur);
    }
    return(
        <>
        <Grid container  sx={{backgroundColor:"white",minHeight:'100vh',minWidth:'100vw',alignItems: "center",}}>
        <Grid  size={12} 
            sx={{width:'100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center'
                }}
        >
            <TextField id="nom"  label={"nom: "} variant="outlined" onChange={(e) => setNom(e.target.value)}/>
           </Grid>
           <Grid size={12}
            sx={{width:'100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: "center",
                alignItems:"center"
                }}>
           
            <TextField id="pass" label={"mot de passe"} variant="outlined" onChange={(e) => setPassword(e.target.value)}/>
          
           </Grid>
           <Grid size={6}
            sx={{width:'100%',
                display: 'flex',
                flexDirection: 'rows',
                justifyContent:" center",
                alignItems:"center"
                }}>
                    <Typography variant="h6" sx={{color:"red"}}>{erreur}</Typography>
          
                 <Button 
                variant="contained"
                color="primary"
                onClick={() =>{
                    ajoutercompte(nom,password);
                }}>
                    ajouter un compte
                </Button>
                   <Button 
                variant="contained"
                color="secondary"
                onClick={() => navigate('/login')}>
                    retour au login
                </Button>
           </Grid>
       </Grid> 
       </>
    )
}
export default AjoutCompte;