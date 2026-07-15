import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import LogoutIcon from "@mui/icons-material/Logout";

import { Link, useNavigate } from "react-router-dom";

const drawerWidth = 240;

function Sidebar() {

    const navigate = useNavigate();

    function logout() {

        localStorage.removeItem("token");

        navigate("/");
    }

    return (

        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box",
                },
            }}
        >

            <Toolbar />

            <List>

                <ListItem disablePadding>
                    <ListItemButton component={Link} to="/dashboard">

                        <ListItemIcon>
                            <DashboardIcon />
                        </ListItemIcon>

                        <ListItemText primary="Dashboard" />

                    </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                    <ListItemButton component={Link} to="/hcps">

                        <ListItemIcon>
                            <PeopleIcon />
                        </ListItemIcon>

                        <ListItemText primary="HCP Management" />

                    </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                    <ListItemButton component={Link} to="/ai">

                        <ListItemIcon>
                            <SmartToyIcon />
                        </ListItemIcon>

                        <ListItemText primary="AI Assistant" />

                    </ListItemButton>
                </ListItem>

                <ListItem disablePadding>

                    <ListItemButton onClick={logout}>

                        <ListItemIcon>
                            <LogoutIcon />
                        </ListItemIcon>

                        <ListItemText primary="Logout" />

                    </ListItemButton>

                </ListItem>

            </List>

        </Drawer>

    );

}

export default Sidebar;