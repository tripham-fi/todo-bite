import { useState } from "react";
import type { priority, Todo } from "../constants/type";
import ToDoTable from "./TodoTable";
import { Button, MenuItem, TextField } from "@mui/material";
import Stack from '@mui/material/Stack';
import { v4 as uuidv4 } from 'uuid';


function TodoList() {
    const [errorMsg, setErrorMsg] = useState("");
    const [todo, setTodo] = useState<Todo>({ id: "", description: "", priority: "low", dueDate: "" })
    const [todos, setTodos] = useState<Todo[]>([])

    const addTodo = () => {
        if (!todo.description) {
            setErrorMsg("Description must not be empty")
            return;
        }
        setTodos([{...todo, id: uuidv4()}, ...todos]);

        setTodo({ id: "", description: "", priority: "low", dueDate: "" });
        setErrorMsg("")
    }

    const handleDelete = (id: string) => {
        setTodos(todos.filter(todo => todo.id != id))
    }

    return (
        <>

            <Stack sx={{mt: 3}} direction={"row"} spacing={2} alignItems={"center"} justifyContent={"center"}>
                <TextField
                    label="Description"
                    onChange={event => setTodo({ ...todo, description: event.target.value })}
                    value={todo.description}
                />

                <TextField
                    select
                    label="Priority"
                    variant="filled"
                    onChange={event => setTodo({ ...todo, priority: event.target.value as priority })}
                    value={todo.priority}
                >
                    <MenuItem value="low">Low</MenuItem >
                    <MenuItem value="medium">Medium</MenuItem >
                    <MenuItem value="high">High</MenuItem >
                </TextField>

                <TextField
                    label="Due date"
                    InputLabelProps={{ shrink: true, required: true }}
                    type="date"
                    onChange={event => setTodo({ ...todo, dueDate: event.target.value })}
                    value={todo.dueDate}
                />


                <Button variant="contained" onClick={addTodo}>Add Todo</Button>

                {errorMsg && (<p>{errorMsg}</p>)}
            </Stack>

            <div>
                <ToDoTable todos={todos} handleDelete={handleDelete} />
            </div>
        </>
    )
}


export default TodoList