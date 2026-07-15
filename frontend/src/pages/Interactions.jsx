import { useEffect, useState } from "react";
import api from "../api/client";


function Interactions(){

    const [interactions,setInteractions] = useState([]);


    useEffect(()=>{

        loadInteractions();

    },[]);



    async function loadInteractions(){

        const response = await api.get(
            "/interactions/"
        );

        setInteractions(response.data);

    }



    async function deleteInteraction(id){

        await api.delete(
            `/interactions/${id}`
        );


        loadInteractions();

    }



    return (

        <div>

            <h1>
                Interaction History
            </h1>


            <table border="1">

                <thead>

                    <tr>

                        <th>ID</th>
                        <th>HCP ID</th>
                        <th>Type</th>
                        <th>Date</th>
                        <th>Notes</th>
                        <th>Action</th>

                    </tr>

                </thead>


                <tbody>

                {
                    interactions.map(
                        (item)=>(

                        <tr key={item.id}>

                            <td>
                                {item.id}
                            </td>


                            <td>
                                {item.hcp_id}
                            </td>


                            <td>
                                {item.interaction_type}
                            </td>


                            <td>
                                {item.interaction_date}
                            </td>


                            <td>
                                {item.notes}
                            </td>


                            <td>

                              <button
onClick={()=>
window.location.href=
`/edit-interaction/${item.id}`
}
>
Edit
</button>


<button
onClick={()=>
deleteInteraction(item.id)
}
>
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


export default Interactions;