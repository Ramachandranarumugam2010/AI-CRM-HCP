import { useEffect, useState } from "react";
import HCPForm from "../components/HCPForm";
import DeleteDialog from "../components/DeleteDialog";
import api from "../api/client";

import {
    Box,
    Typography,
    Button,
    TextField,
    Snackbar,
    Alert
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

import HCPTable from "../components/HCPTable";

function HCPs() {

    const [hcps, setHcps] = useState([]);
    const [search, setSearch] = useState("");

    const [openForm, setOpenForm] = useState(false);
    const [editing, setEditing] = useState(null);

    const [deleteTarget, setDeleteTarget] = useState(null);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success"
    });

    useEffect(() => {
        loadHCPs();
    }, []);

    async function loadHCPs() {
        try {
            const response = await api.get("/hcps");
            setHcps(response.data);
        } catch (err) {
            console.error(err);
            showSnackbar("Failed to load HCPs", "error");
        }
    }

    function showSnackbar(message, severity = "success") {
        setSnackbar({ open: true, message, severity });
    }

    const filtered = hcps.filter(hcp =>
        hcp.name
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    async function handleSave(data) {
        try {
            if (editing) {
                await api.put(`/hcps/${editing.id}`, data);
                showSnackbar("HCP updated successfully");
            } else {
                await api.post("/hcps", data);
                showSnackbar("HCP added successfully");
            }

            setOpenForm(false);
            setEditing(null);
            loadHCPs();

        } catch (err) {
            console.error(err);
            showSnackbar("Failed to save HCP", "error");
        }
    }

    async function handleDeleteConfirm() {
        try {
            await api.delete(`/hcps/${deleteTarget.id}`);
            showSnackbar("HCP deleted successfully");
            setDeleteTarget(null);
            loadHCPs();
        } catch (err) {
            console.error(err);
            showSnackbar("Failed to delete HCP", "error");
        }
    }

    return (

        <Box>

            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
            >

                <Typography
                    variant="h4"
                    fontWeight="bold"
                >
                    HCP Management
                </Typography>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => {
                        setEditing(null);
                        setOpenForm(true);
                    }}
                >
                    Add HCP
                </Button>

            </Box>

            <TextField
                label="Search Doctor"
                fullWidth
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
                sx={{ mb: 3 }}
            />

            <HCPTable
                rows={filtered}
                onEdit={(hcp) => {
                    setEditing(hcp);
                    setOpenForm(true);
                }}
                onDelete={(hcp) => {
                    setDeleteTarget(hcp);
                }}
            />

            <HCPForm
                open={openForm}
                editing={editing}
                onClose={() => {
                    setOpenForm(false);
                    setEditing(null);
                }}
                onSave={handleSave}
            />

            <DeleteDialog
                open={Boolean(deleteTarget)}
                name={deleteTarget?.name}
                onClose={() => setDeleteTarget(null)}
                onConfirm={handleDeleteConfirm}
            />

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
            >
                <Alert
                    severity={snackbar.severity}
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>

        </Box>

    );

}

export default HCPs;