export type Todo = {
    description: string;
    priority: priority;
    dueDate: string
}

export type priority = 'low' | 'medium' | 'high';