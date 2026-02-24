export type Todo = {
    id: string;
    description: string;
    priority: priority;
    dueDate: string
}

export type priority = 'low' | 'medium' | 'high';