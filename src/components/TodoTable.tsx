import type { Todo } from "../constants/type";

type ToDoTableProp = {
    todos: Todo[];
    handleDelete: (row: number) => void;
}

function ToDoTable({ todos, handleDelete }: ToDoTableProp) {
    return (
        <>
            <table>
                <thead>
                    <tr>
                        <th>Description</th>
                        <th>Priority</th>
                        <th>Due Date</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {todos.map((todo, index) => (
                        <tr key={index}>
                            <td>{todo.description}</td>
                            <td>{todo.priority}</td>
                            <td>{todo.dueDate}</td>
                            <td>
                                <button onClick={() => handleDelete(index)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}

export default ToDoTable