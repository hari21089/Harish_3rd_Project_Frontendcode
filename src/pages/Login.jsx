import { useState } from "react";
import API from "../api";
import './pages.css';

export default function Login() {
    const [data, setData] = useState({ email: "", password: "" });

    const login = async () => {
        const res = await API.post("/auth/login", data);
        localStorage.setItem("token", res.data.token);
        window.location = "/dashboard";
    };

    return (
        <div className="login_maincontainer">

            <h1 color="black" style={{textAlign:"center", marginTop:"30px"}}>MERN Integration/Login Page</h1>

            <div className="login_incontainer" style={{width:"400px"}}>

                <h2>Login</h2><br/><br/>
                <input placeholder="Email" onChange={e => setData({ ...data, email: e.target.value })} /><br /><br />
                <input type="password" placeholder="Password" onChange={e => setData({ ...data, password: e.target.value })} /><br /><br />
                <button onClick={login} className="login_bbutton">Login</button><br /><br />
                <div className="login_button">
                <p onClick={() => (window.location = "/register")}>Don't have account? </p>
                <p onClick={() => (window.location = "/register")}>Register</p>
                </div>
            </div>


        </div>
    );
}