import { useEffect, useState } from "react";
import API from "../api";

export default function CustomerList() {
    const [data, setData] = useState([]);

    useEffect(() => {
        API.get("/customers").then(res => setData(res.data));
    }, []);

    const del = async (id) => {
        await API.delete(`/customers/${id}`);
        window.location.reload();
    };

    return (

        <div className="list_maincontainer" >

            <div className="list_incontainer" >

                {data.map(c => (
                    <div key={c._id}  className="added" style={{padding:"20px"}}>
                       <h2> {c.name} - {c.email}</h2> 
                        <button onClick={() => del(c._id)} style={{width:'25%', height:'20%'}}>Delete</button>
                    </div>
                ))}

            </div>


        </div>
    );
}