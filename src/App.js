import SignUp from './SignUp';
import Login from './Login';
import Verification from './Verification';
import { Routes, Route } from 'react-router-dom';

const App=()=>{
return(
<Routes>
    <Route path="/" element={<Login />} />
    
    <Route path="/sign-up" element={<SignUp />} />

    <Route path='/verification' element={<Verification />} />
</Routes>
);

  
}

export default App;
