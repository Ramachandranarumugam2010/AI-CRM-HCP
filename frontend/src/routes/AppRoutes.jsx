import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import HCPList from "../pages/HCPList";
import AddHCP from "../pages/AddHCP";
import Interactions from "../pages/Interactions";
import AddInteraction from "../pages/AddInteraction";
import EditInteraction from "../pages/EditInteraction";
import AIChat from "../pages/AIChat";
function AppRoutes(){

    return (

        <BrowserRouter>

            <Routes>

                <Route 
                    path="/dashboard"
                    element={<Dashboard />}
                />


                <Route 
                    path="/hcps"
                    element={<HCPList />}
                />


                <Route 
                    path="/add-hcp"
                    element={<AddHCP />}
                />


                <Route 
                    path="/interactions"
                    element={<Interactions />}
                />

<Route
 path="/edit-interaction/:id"
 element={<EditInteraction />}
/>
                <Route 
                    path="/add-interaction"
                    element={<AddInteraction />}
                />
<Route path="/ai" element={<AIChat />} />
            </Routes>


        </BrowserRouter>

    );

}


export default AppRoutes;