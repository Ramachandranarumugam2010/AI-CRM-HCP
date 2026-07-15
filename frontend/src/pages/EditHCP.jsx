import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/client";


function EditHCP(){

    const { id } = useParams();


    const [hcp,setHcp] = useState({});


    useEffect(()=>{

        loadHCP();

    },[]);



    async function loadHCP(){

        const response = await api.get(
            `/hcps/${id}`
        );

        setHcp(response.data);

    }



    function handleChange(e){

        setHcp({

            ...hcp,

            [e.target.name]:
            e.target.value

        });

    }



    async function updateHCP(e){

        e.preventDefault();


        await api.put(
            `/hcps/${id}`,
            hcp
        );


        alert(
            "HCP Updated Successfully"
        );

    }



    return (

        <div>

            <h1>
                Edit HCP
            </h1>


            <form onSubmit={updateHCP}>


                <input
                name="name"
                value={hcp.name || ""}
                onChange={handleChange}
                />


                <input
                name="specialty"
                value={hcp.specialty || ""}
                onChange={handleChange}
                />


                <input
                name="hospital"
                value={hcp.hospital || ""}
                onChange={handleChange}
                />


                <input
                name="city"
                value={hcp.city || ""}
                onChange={handleChange}
                />


                <input
                name="email"
                value={hcp.email || ""}
                onChange={handleChange}
                />


                <input
                name="phone"
                value={hcp.phone || ""}
                onChange={handleChange}
                />


                <button>
                    Update
                </button>


            </form>


        </div>

    );

}


export default EditHCP;