import { useState } from "react";
import API from "../api";
import "./components.css"
import CustomerList from "./CustomerList";

export default function CustomerForm() {
    const [data, setData] = useState({ name: "", email: "", phone: "" });

    const add = async () => {
        await API.post("/customers", data);
        window.location.reload();
    };

    return (

        <>
        <div className="customerform_maincontainer">

            


        <div className="customerform_incontainer">
            <h1 style={{textAlign:"center"}}>Dashboard</h1><br/><br/>

            <input placeholder="Name" onChange={e => setData({ ...data, name: e.target.value })} /><br/><br/>
            
            <input placeholder="Email" onChange={e => setData({ ...data, email: e.target.value })} /><br/><br/>
            <input placeholder="Phone" onChange={e => setData({ ...data, phone: e.target.value })} /><br/><br/>
            <button onClick={add}>Add</button><br/><br/>

        </div>

         



        </div>
        

        </>
    );
}