import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";
import { Link } from 'react-router-dom';
import './Login.css'
const Login=()=>{
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  return (
     <div className="login-form">     
        <form onSubmit={(e)=>e.preventDefault()}>
          <p className="title">Se connecter</p>
            
           <div  className="icons">
             <p>
              Se connecter avec:
             </p>
                <a href="https://www.facebook.com/">
                    <FaFacebookF />
              </a>
        
              <a href="https://www.google.com/">
                  <FcGoogle />
              </a>
            </div>
         <input type="email" 
           value={email}  
           onChange={(e)=>setEmail(e.target.value)} 
           id="email" 
           placeholder="Email" 
           required
           />
          <input type="password" 
            value={password} 
            onChange={(e)=>setPassword(e.target.value)}
            id="password" 
            placeholder="Mot de passe" 
            required
           />
           <Link to="/verification">mot de passe oublié!</Link>
           <button type="submit">Se connecter</button>

        </form>
  
        <div className="start-sign-up">
           <p className="title">
              Crééz un compte
           </p>
            <p>
              Vous n'avez pas de compte?
              <Link to="/sign-up">S'inscrire</Link>
            </p>
  
            
        </div>
     </div>);
}

export default Login