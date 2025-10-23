import { Nav } from "../Nav/Nav"
import "./Header.css"

export const Header = () => {
    return (<header>
        <div class="encabezado"><img src="public/images/Logo.png" alt="Logo de HoneyPot"/>      
        </div>
        
        <Nav/>
    </header>
    );
};