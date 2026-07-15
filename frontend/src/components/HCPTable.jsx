import { DataGrid } from "@mui/x-data-grid";
import {
    IconButton,
    Stack
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function HCPTable({
    rows,
    onEdit,
    onDelete
}) {

    const columns = [

        {
            field: "id",
            headerName: "ID",
            width: 70
        },

        {
            field: "name",
            headerName: "Doctor",
            flex: 1
        },

        {
            field: "specialty",
            headerName: "Specialty",
            flex: 1
        },

        {
            field: "hospital",
            headerName: "Hospital",
            flex: 1
        },

        {
            field: "city",
            headerName: "City",
            flex: 1
        },

        {
            field: "actions",
            headerName: "Actions",
            width: 130,

            renderCell: (params) => (

                <Stack
                    direction="row"
                    spacing={1}
                >

                    <IconButton
                        color="primary"
                        onClick={() => onEdit(params.row)}
                    >

                        <EditIcon />

                    </IconButton>

                    <IconButton
                        color="error"
                        onClick={() => onDelete(params.row)}
                    >

                        <DeleteIcon />

                    </IconButton>

                </Stack>

            )

        }

    ];

    return (

        <DataGrid
            rows={rows}
            columns={columns}
            pageSizeOptions={[5, 10]}
            initialState={{
                pagination: {
                    paginationModel: {
                        pageSize: 5
                    }
                }
            }}
            autoHeight
        />

    );

}

export default HCPTable;