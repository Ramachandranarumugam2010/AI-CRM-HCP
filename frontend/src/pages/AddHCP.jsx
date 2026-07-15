import { useState } from "react";
import api from "../api/client";


function AddHCP() {

    const [hcp, setHcp] = useState({
        name: "",
        specialty: "",
        hospital: "",
        city: "",
        email: "",
        phone: ""
    });


    function handleChange(e) {

        setHcp({
            ...hcp,
            [e.target.name]: e.target.value
        });

    }


    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const response = await api.post(
                "/hcps/",
                hcp
            );

            alert("HCP Added Successfully ✅");

            console.log(response.data);


            setHcp({
                name: "",
                specialty: "",
                hospital: "",
                city: "",
                email: "",
                phone: ""
            });


        } catch(error) {

            console.error(error);

            alert("Failed to add HCP");

        }

    }


    return (

        <div>

            <h1>Add New HCP</h1>


            <form onSubmit={handleSubmit}>


                <input
                    name="name"
                    placeholder="Doctor Name"
                    value={hcp.name}
                    onChange={handleChange}
                />

                <br/>


                <input
                    name="specialty"
                    placeholder="Specialty"
                    value={hcp.specialty}
                    onChange={handleChange}
                />

                <br/>


                <input
                    name="hospital"
                    placeholder="Hospital"
                    value={hcp.hospital}
                    onChange={handleChange}
                />

                <br/>


                <input
                    name="city"
                    placeholder="City"
                    value={hcp.city}
                    onChange={handleChange}
                />

                <br/>


                <input
                    name="email"
                    placeholder="Email"
                    value={hcp.email}
                    onChange={handleChange}
                />

                <br/>


                <input
                    name="phone"
                    placeholder="Phone"
                    value={hcp.phone}
                    onChange={handleChange}
                />

                <br/><br/>


                <button type="submit">
                    Save HCP
                </button>


            </form>


        </div>

    );

}


export default AddHCP;