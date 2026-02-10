import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import type { Todo } from "../constants/type";

type ToDoTableProp = {
    todos: Todo[];
    handleDelete: (row: number) => void;
}

function ToDoTable({ todos, handleDelete }: ToDoTableProp) {
    return (
        <>
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Description</TableCell>
                            <TableCell>Priority</TableCell>
                            <TableCell>Due Date</TableCell>
                            <TableCell>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {todos.map((todo, index) => (
                            <TableRow key={index}>
                                <TableCell >{todo.description}</TableCell >
                                <TableCell >{todo.priority}</TableCell >
                                <TableCell >{todo.dueDate}</TableCell >
                                <TableCell >
                                    <Button onClick={() => handleDelete(index)}>Delete</Button>
                                </TableCell >
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    )
}

export default ToDoTable