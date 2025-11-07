import { useReducer } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";
import { Link } from 'react-router-dom';
import './SignUp.css';
const defaultState={
  usename:"",
  email:"",
  phone:"",
  password:""
}
const reducer=(state,action)=>{

}

const SignUp=()=>{
  const [state,dispatch]=useReducer(reducer,defaultState)
    return (
     <div className="sign-up-form">
  
        <form onSubmit={(e)=>e.preventDefault()}>
           <p className="title">
              S'inscrire
            </p>
          <input type="text" 
            value={state.username} 
            onChange={()=>{
  
            }}
            id="username" 
            placeholder="Nom d'utilisateur" 
            required
           />
          <input type="email" 
           value={state.email}  
           onChange={()=>{
              
            }} 
           id="email" 
           placeholder="Email" 
           required
           />
          <input type="text" 
           value={state.phone}
           onChange={()=>{
              
            }} 
           id="phone" 
           placeholder="Numéro de téléphone" 
           required
           />
          <input type="password" 
            value={state.password} 
            onChange={()=>{
              
            }}
            id="password" 
            placeholder="Mot de passe" 
            required
           />
          <button type="submit">S'inscrire</button>
        </form>
  
        <div className="start-login">
            <p className="title">
              Connectez vous
            </p>
            <p className="prev-page">
              Vous avez deja un compte?
              <Link to="/">Se connecter</Link>
            </p>
  
            <a href="https://www.facebook.com/">
              <FaFacebookF />
              <label>Se connecter avec Facebook</label>
            </a>
  
            <a href="https://www.google.com/">
              <FcGoogle />
              <label>Se connecter avec Google</label>
            </a>
        </div>
     </div>
    
    );
  }
  
  export default SignUp;