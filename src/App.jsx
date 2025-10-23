import './App.css';
import { Header } from './components/Header/Header';
///import { Nav } from "./components/Nav/Nav";
import { ItemDetailContainer } from './components/ItemDetailContainer/ItemDetailContainer';
import { ItemListContainer } from './components/ItemListContainer/ItemListContainer';
import {BrowserRouter,Route,Routes} from "react-router-dom";
import { CartProvider } from './context/CartContext/CartProvider';
import { Footer } from './components/Footer/Footer';


function App() {
  return(
    <>
    <BrowserRouter>
        <CartProvider>
          <Header/>
          {/*<Nav/>*/}
          <Routes>
          <Route path= "/" element={<ItemListContainer/>}/>
          <Route path="/detail/:id" element={<ItemDetailContainer/>}/>
        </Routes> 
        <Footer/>       
      </CartProvider> 
    </BrowserRouter>
    </>
    
  );

}

export default App
