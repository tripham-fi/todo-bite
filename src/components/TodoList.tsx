import { useState } from "react";
import type { priority, Todo } from "../constants/type";
import ToDoTable from "./TodoTable";


function TodoList() {
    const [errorMsg, setErrorMsg] = useState("");
    const [todo, setTodo] = useState<Todo>({ description: "", priority: "low", dueDate: "" })
    const [todos, setTodos] = useState<Todo[]>([])

    const addTodo = () => {
        if(!todo.description) {
            setErrorMsg("Description must not be empty")
            return;
        }
        setTodos([todo, ...todos]);

        setTodo({ description: "", priority: "low", dueDate: "" });
        setErrorMsg("")
    }

    const handleDelete = (indexToDelete: number) => {
        setTodos(todos.filter((_, index) => index != indexToDelete))
    }

    return (
        <>
            <h3>My Todos</h3>
            <input
                placeholder="Description"
                onChange={event => setTodo({ ...todo, description: event.target.value })}
                value={todo.description}
            />
            <input
                placeholder="Due date"
                type="date"
                onChange={event => setTodo({ ...todo, dueDate: event.target.value })}
                value={todo.dueDate}
            />
            <select
                title="Priority"
                onChange={event => setTodo({ ...todo, priority: event.target.value as priority })}
                value={todo.priority}
            >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>

            <button onClick={addTodo}>Add Todo</button>

            {errorMsg && (<p>{errorMsg}</p>)}

            <ToDoTable todos={todos} handleDelete={handleDelete}/>
        </>
    )
}


export default TodoList