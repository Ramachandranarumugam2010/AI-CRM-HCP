import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/client";


function EditInteraction(){

    const {id} = useParams();

    const navigate = useNavigate();


    const [form,setForm] = useState({
        hcp_id:"",
        interaction_type:"",
        interaction_date:"",
        notes:""
    });



    useEffect(()=>{

        loadInteraction();

    },[]);



    async function loadInteraction(){

        const response = await api.get(
            `/interactions/${id}`
        );


        setForm(response.data);

    }



    function handleChange(e){

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    }



    async function updateInteraction(e){

        e.preventDefault();


        await api.put(
            `/interactions/${id}`,
            form
        );


        navigate("/interactions");

    }



    return (

        <div>

            <h1>
                Edit Interaction
            </h1>


            <form onSubmit={updateInteraction}>


                <input
                name="interaction_type"
                value={form.interaction_type}
                onChange={handleChange}
                placeholder="Type"
                />


                <input
                type="date"
                name="interaction_date"
                value={form.interaction_date}
                onChange={handleChange}
                />


                <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Notes"
                />


                <button>
                    Update
                </button>


            </form>


        </div>

    );

}


export default EditInteraction;