import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { useNavigate, Outlet } from "react-router-dom";
import { LoginContext } from "../../contexte/loginContext";
import { useContext, useEffect } from "react";

interface NavItem{
    label: React.ReactNode
    path: string;
}

const navItemsBase: NavItem[] = [
    {label:"Acceuil",path:'/'},
    {label:"Jeux",path:'/jeux'},
    {label:"Developpeurs",path:'/dev'},
    {label:"Editeurs",path:'/editeur'},
    {label:"Noter un jeu",path:'/rate'}
]
function Menu(){
    const navigate = useNavigate();
    const {isLoggedIn, logout, isAdmin} = useContext(LoginContext);
    useEffect(() =>{
    if (!isLoggedIn) {
        navigate('/login');
    }
}, [isLoggedIn]);
const navItems = isAdmin 
        ? [...navItemsBase, { label: "Admin", path: '/admin' }]
        : navItemsBase;
return(<>
    <AppBar position="fixed" elevation={4} sx={{backgroundColor:"red",color:"black"}}>
        
         <Toolbar sx={{justifyContent: 'space-between', alignItems: 'center'}}>
            <Box sx={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
            <Typography
              variant="h4"
              onClick={() => navigate('/')}
              sx={{
                fontWeight: 'bold',
                cursor: 'pointer',
                letterSpacing: 1
              }}
            >
              le coin gaming
            </Typography>
          </Box>
            <Box sx={{display:{xs: 'none', md:'flex'}, gap:5, justifyContent: 'center'}}>
            {navItems.map((item,i)=>{
              return(
                <Button
                key={i}
                color="inherit"
                onClick={()=>{
                    navigate(item.path);
                }}
                >
                    {item.label}
                </Button>
              )
            })}
        </Box>
        <Box sx={{ flex: 1, display: { xs: 'none', md: 'flex' }, justifyContent:'right' }} >
            <Button
                variant="contained"
                sx={{backgroundColor:"black",color:"red",fontWeight: 'bold'}}
                onClick={logout
                }>
                    se deconnecter
                </Button>
        </Box>
        </Toolbar>
    </AppBar>
    <Outlet/>
</>)
}
export default Menu
