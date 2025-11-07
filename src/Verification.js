import { useState,useEffect } from "react";
import './Verification.css';
const Verification=()=>{
    const [email,setEmail]=useState("");
    const [code,setCode]=useState("");
    const [isPressed,setIsPressed]=useState(false);
    const [isValid,setIsValid]=useState(false);
    const getCode=(e)=>{
       e.preventDefault()
        // sent email
       setIsPressed(!isPressed)
    }
    const checkCode=(e)=>{
       e.preventDefault()
       //check if code is valid
       setIsValid(true)
    }

    useEffect(()=>{
       
    },[isPressed])

    if(!isPressed&&!isValid){
        return(
        <form onSubmit={getCode}>
          <p className="title">
            Récupération de compte
          </p>
          <p>
            Saissisez votre addresse Email.
            Vous recevrez un code de validation
          </p>
          <div className="input-field">
            <label htmlFor="email">
             Email:
            </label>
            <input type="email" id="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <button type="submit">suivant</button>
          </div>
          
          <p>réessayez si vous ne recevez pas d'email</p>
        </form>
      )
    }

    else if(isPressed&&!isValid){
        return(
            <form onSubmit={checkCode}>
                <p className="title">
                    Saisissez le code
                </p>
                <input type="text" className="confirmation" value={code} onChange={(e)=>setCode(e.target.value)} placeholder="###" />
                <p>
                    Vous n'avez pas reçu d'email?
                    <button onClick={()=>setIsPressed(!isPressed)}>Renvoyer</button>
               </p>
                <button type="submit">suivant</button>
            </form>
        )
    }

    else if(isValid){
        return(
            <form onSubmit={checkCode}>
                <p className="title">
                  Saisissez un nouveau mot de passe
                </p>
                <div>
                  <label htmlFor="password">mot de passe:</label>
                  <input type="password" id="password" />
                </div>
                <div>
                  <label htmlFor="confirmation">confirmation:</label>
                  <input type="password" id="confirmation" />
                </div>
                <button type="submit">suivant</button>
            </form>
        )
    }
    
   
}

export default Verification