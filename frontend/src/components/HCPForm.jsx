import { useEffect, useState } from "react";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack
} from "@mui/material";

function HCPForm({

    open,
    onClose,
    onSave,
    editing

}) {

    const [form, setForm] = useState({

        name: "",
        specialty: "",
        hospital: "",
        city: "",
        email: "",
        phone: ""

    });

    useEffect(() => {

        if (editing) {

            setForm(editing);

        } else {

            setForm({

                name: "",
                specialty: "",
                hospital: "",
                city: "",
                email: "",
                phone: ""

            });

        }

    }, [editing]);

    function handleChange(e) {

        setForm({

            ...form,
            [e.target.name]: e.target.value

        });

    }

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
        >

            <DialogTitle>

                {editing ? "Edit HCP" : "Add HCP"}

            </DialogTitle>

            <DialogContent>

                <Stack spacing={2} mt={1}>

                    <TextField
                        label="Name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                    />

                    <TextField
                        label="Specialty"
                        name="specialty"
                        value={form.specialty}
                        onChange={handleChange}
                    />

                    <TextField
                        label="Hospital"
                        name="hospital"
                        value={form.hospital}
                        onChange={handleChange}
                    />

                    <TextField
                        label="City"
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                    />

                    <TextField
                        label="Email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <TextField
                        label="Phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                    />

                </Stack>

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={onClose}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={() => onSave(form)}
                >
                    Save
                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default HCPForm;