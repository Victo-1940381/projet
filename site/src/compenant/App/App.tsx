import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Acceuil from '../Acceuil/Acceuil'
import Menu from '../Menu/Menu'
import LoginProvider from '../../contexte/loginContext'
import Login from '../Login/Login'
import UnJeu from '../UnJeu/UnJeu'
import ListeJeux from '../ListeJeu/ListeJeu'
import UnDev from '../UnDev/UnDev'
import ListeDev from '../ListeDev/ListeDev'
import UnEdit from '../UnEdit'
import ListeEdit from '../ListeEdit/ListeEdit'
import AjoutCompte from '../AjoutCompte/AjoutCompte'
import Admin from '../Admin/Admin'
import AjoutJeu from '../AjoutModifJeu/AjoutModifJeu'
import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import 'dayjs/locale/fr-ca';
import AjoutDev from '../AjoutModifDev/AjoutModifDev'
import AjoutEdit from '../AjoutModifEdit/AjoutModifEdit'
import NoterJeu from '../NoterJeu/NoterJeu'
import AjoutModifJeu from '../AjoutModifJeu/AjoutModifJeu'
import AjoutModifDev from '../AjoutModifDev/AjoutModifDev'
import AjoutModifEdit from '../AjoutModifEdit/AjoutModifEdit'
function App() {
  return(
    <>
    <LoginProvider>
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="fr-ca">
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Menu />}>
        <Route index element={<Acceuil />}/>
        <Route path='/jeux' element={<ListeJeux/>}/>
        <Route path='/jeux/:id' element={<UnJeu/>}/>
        <Route path='/jeux/ajout' element={<AjoutModifJeu/>}/>
        <Route path='/jeux/modif/:id' element={<AjoutModifJeu/>}/>
        <Route path='/dev' element={<ListeDev/>}/>
        <Route path='/dev/:id' element={<UnDev/>}/>
        <Route path='/dev/ajout' element={<AjoutModifDev/>}/>
        <Route path='/dev/modif/:id' element={<AjoutModifDev/>}/>
        <Route path='/editeur' element={<ListeEdit/>}/>
        <Route path='/editeur/:id' element={<UnEdit/>}/>
        <Route path='/editeur/ajout' element={<AjoutModifEdit/>}/>
        <Route path='/editeur/modif/:id' element={<AjoutModifEdit/>}/>
        <Route path='/admin' element={<Admin/>} />
        <Route path='/rate' element={<NoterJeu/>} />
        </Route>
        <Route path='/login' element={<Login/>} />
        <Route path='/creerCompte' element={<AjoutCompte/>} />
      </Routes>
      </BrowserRouter>
      </LocalizationProvider>
      </LoginProvider>
    </>
  )
  
}

export default App
