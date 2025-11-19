"use client";
import { createTodo, deleteTodo, fetchAllTodo, updateTodo } from "@/service/TodoAPI";
import { ITodos } from "@/types";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState<ITodos[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [input, setInput] = useState<string>("");

  // fetch all todos
  const loadTodos = async (): Promise<void> => {
    try {
      const todo = await fetchAllTodo();
      setTodos(todo);
      console.log("hasil fetchAllTodo:", todo);
    } catch (err) {
      console.error("Error load todos:", err);
    } finally{
      setIsLoading(false);
    }
  };

  // add task
  const addTask = async () => {
    if (!input.trim()) return; 
    setIsLoading(true)

    try {
      const newTodo = await createTodo({
        task: input,
      });
      setInput("");
      window.location.reload()
    } catch (err){
      console.error("Gagal menambah todo:", err)
    }
  }

  // toggle task
  const toggleTask = async (todo: ITodos) => {
    try{
      const updated = await updateTodo(todo.id, {
        is_done: !todo.is_done,
      })
  
      setTodos(prev =>
        prev.map(t =>
          t.id === todo.id ? { ...t, is_done: updated.is_done } : t
        )
      );
    } catch (err) {
      console.error("Gagal update:", err)
    }
  }

  // handle delete
  const handleDelete = async (id: number) => {
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(todo => todo.id !== id))
    } catch (err){
      console.error("Gagal hapus: ", err)
    }
  }

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-900 via-purple-900 to-purple-800 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-blue-900 flex items-center gap-2">
            To-Do List <span className="text-2xl">📝</span>
          </h1>
        </div>

        {/* Input Section */}
        <div className="flex gap-3 mb-8">
          <input
            type="text"
            placeholder="add your task here"
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            className="flex-1 px-6 py-3 bg-gray-100 text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 transition"
          />
          <button
            onClick={addTask}
            className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-full transition transform hover:scale-105 active:scale-95"
          >
            Add
          </button>
        </div>

        {/* Tasks List */}
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-8 animate-pulse"
              ></div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {todos.map((todo: ITodos, index: number) => (
              <div
                key={todo.id}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition group"
              >
                <button
                  onClick={() => toggleTask(todo)}
                  className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition ${
                  todo.is_done
                    ? 'bg-red-500 border-red-600'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                ></button>
                <span className={`flex-1 text-lg transition text-gray-900 ${
                  todo.is_done
                    ? 'text-gray-400 line-through'
                    : 'text-gray-900'
                }`}>
                  {todo.task}
                </span>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="shrink-0 text-gray-400 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
