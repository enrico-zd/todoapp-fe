import { ITodos } from "@/types";


// fetch all todo
export const fetchAllTodo = async (): Promise<ITodos[]> => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/todos`
    );

    if (!res.ok) {
        throw new Error("failed to fetch data todos")
    }

    return res.json();
}

// create todo
export const createTodo = async (data: {task: string}): Promise<ITodos> => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/todos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
    })

    if (!res.ok) {
        throw new Error("Failed to create todo");
    }

    return res.json();
}

// update todo
export const updateTodo = async (
    id: number,
    data: Partial<ITodos>
): Promise<ITodos> => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/todos/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })

    if (!res.ok) {
        throw new Error("Failed to update todo")
    }

    return res.json();
}

export const deleteTodo = async (id: number): Promise<void> => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/todos/${id}`, {
        method: "DELETE",
    })

    if (!res.ok) {
        throw new Error("Failed to delete todo")
    }
}