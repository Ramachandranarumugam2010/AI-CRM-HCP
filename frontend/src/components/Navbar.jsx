import {
    AppBar,
    Toolbar,
    Typography
} from "@mui/material";

function Navbar() {

    return (

        <AppBar position="fixed">

            <Toolbar>

                <Typography
                    variant="h6"
                    sx={{ flexGrow: 1 }}
                >
                    AI First CRM
                </Typography>

            </Toolbar>

        </AppBar>

    );

}

export default Navbar;