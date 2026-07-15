import {

    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Typography,
    Button

} from "@mui/material";

function DeleteDialog({

    open,
    onClose,
    onConfirm,
    name

}) {

    return (

        <Dialog
            open={open}
            onClose={onClose}
        >

            <DialogTitle>

                Delete HCP

            </DialogTitle>

            <DialogContent>

                <Typography>

                    Are you sure you want to delete

                    <b> {name}</b> ?

                </Typography>

            </DialogContent>

            <DialogActions>

                <Button onClick={onClose}>
                    Cancel
                </Button>

                <Button
                    color="error"
                    variant="contained"
                    onClick={onConfirm}
                >
                    Delete
                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default DeleteDialog;