import { useEffect, useState } from "react";
import api from "../api/client";


function AddInteraction(){

    const [hcps,setHcps] = useState([]);

    const [form,setForm] = useState({
        hcp_id:"",
        interaction_type:"Visit",
        interaction_date:"",
        notes:""
    });


    useEffect(()=>{

        api.get("/hcps/")
        .then(res=>{
            setHcps(res.data);
        })

    },[]);



    function handleChange(e){

        setForm({
            ...form,
            [e.target.name]:e.target.value
        });

    }



    async function submit(e){

        e.preventDefault();


        await api.post(
            "/interactions/",
            form
        );


        alert(
            "Interaction Added"
        );

    }



    return (

        <div>

        <h1>
            Add Interaction
        </h1>


        <form onSubmit={submit}>


        <select
        name="hcp_id"
        onChange={handleChange}
        >

        <option>
            Select HCP
        </option>


        {
            hcps.map(hcp=>(

                <option 
                key={hcp.id}
                value={hcp.id}
                >

                {hcp.name}

                </option>

            ))
        }


        </select>


        <br/>


        <select
        name="interaction_type"
        onChange={handleChange}
        >

            <option>
                Visit
            </option>

            <option>
                Call
            </option>

            <option>
                Email
            </option>

        </select>


        <br/>


        <input
        type="date"
        name="interaction_date"
        onChange={handleChange}
        />


        <br/>


        <textarea
        name="notes"
        placeholder="Notes"
        onChange={handleChange}
        />


        <br/>


        <button>
            Save
        </button>


        </form>


        </div>

    );

}


export default AddInteraction;