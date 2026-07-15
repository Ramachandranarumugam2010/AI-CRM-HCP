import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";


function HCPList(){

    const [hcps, setHcps] = useState([]);


    useEffect(()=>{

        loadHCPs();

    },[]);



    async function loadHCPs(){

        const response = await api.get("/hcps/");

        setHcps(response.data);

    }



    async function deleteHCP(id){

        const confirmDelete = window.confirm(
            "Delete this HCP?"
        );


        if(!confirmDelete)
            return;


        await api.delete(
            `/hcps/${id}`
        );


        alert(
            "HCP deleted successfully"
        );


        loadHCPs();

    }



    return (

        <div>

            <h1>
                HCP Management
            </h1>


            <Link to="/add-hcp">
                ➕ Add HCP
            </Link>


            <br/><br/>


            <table border="1">

                <thead>

                    <tr>

                        <th>Name</th>

                        <th>Specialty</th>

                        <th>Hospital</th>

                        <th>City</th>

                        <th>Actions</th>

                    </tr>

                </thead>


                <tbody>

                {
                    hcps.map((hcp)=>(

                        <tr key={hcp.id}>


                            <td>
                                {hcp.name}
                            </td>


                            <td>
                                {hcp.specialty}
                            </td>


                            <td>
                                {hcp.hospital}
                            </td>


                            <td>
                                {hcp.city}
                            </td>


                            <td>


                                <Link 
                                to={`/edit-hcp/${hcp.id}`}>
                                    Edit
                                </Link>


                                &nbsp; | &nbsp;


                                <button
                                onClick={() =>
                                    deleteHCP(hcp.id)
                                }>
                                    Delete
                                </button>


                            </td>


                        </tr>

                    ))
                }


                </tbody>


            </table>


        </div>

    );

}


export default HCPList;