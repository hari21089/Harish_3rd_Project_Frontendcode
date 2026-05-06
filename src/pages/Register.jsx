import { useState } from "react";
import API from "../api";

export default function Register() {
    const [data, setData] = useState({ name: "", email: "", password: "" });

    const register = async () => {
        await API.post("/auth/register", data);
        alert("Registered");
    };

    return (
        <div className="register_maincontainer" >

            <h1 color="black" style={{textAlign:"center", marginTop:"30px"}}>MERN Integration/Registration Page</h1>

           <div className="login_incontainer" style={{width:"400px"}}>

            <h2>Register</h2><br/>
            <input placeholder="Name" onChange={e => setData({ ...data, name: e.target.value })} /><br/><br/>
            <input placeholder="Email" onChange={e => setData({ ...data, email: e.target.value })} /><br/><br/>
            <input type="password" placeholder="Password" onChange={e => setData({ ...data, password: e.target.value })} /><br/><br/>
            <button onClick={register} className="login_bbutton">Register</button>

           </div>

        </div>
    );
}