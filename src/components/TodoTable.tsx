import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import type { Todo } from "../constants/type";
import { DataGrid, GridActionsCell, GridActionsCellItem, type GridColDef, type GridRenderCellParams } from '@mui/x-data-grid';
import DeleteIcon from '@mui/icons-material/Delete';

type ToDoTableProp = {
    todos: Todo[];
    handleDelete: (id: string) => void;
}

function ToDoTable({ todos, handleDelete }: ToDoTableProp) {
    const columns: GridColDef[] = [
        { field: 'description', headerName: "Description", width: 300  },
        { field: 'priority', headerName: "Priority" },
        { field: 'date', headerName: "Due date", width: 150  },
        {
            field: 'action', type: 'actions', headerName: "Actions",
            renderCell: (p: GridRenderCellParams) => [
                <GridActionsCell {...p}>
                    <GridActionsCellItem
                        icon={<DeleteIcon />}
                        onClick={() => handleDelete(p.id as string)}
                        label="Delete" />
                </GridActionsCell>
            ]
        }
    ]

    return (
        <>
            <div style={{ height: 500, width: '60%', margin: 'auto' }}>
                <DataGrid rows={todos} columns={columns} autoPageSize={true} />
            </div>
        </>
    )
}

export default ToDoTable