import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { createTask } = useContext(TaskContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    createTask({
      title,
      description,
    });
    setDescription("");
    setTitle("");
  };

  return (
    <div className="w-md mx-auto">
      <form onSubmit={handleSubmit} className="bg-slate-900 p-10 mb-5 flex flex-col gap-4 rounded-2xl">
        <h1 className="text-4xl font-bold font-[Urbanist]">Create Task</h1>
        <input
          required
          className="bg-white p-2 rounded-md font-[Urbanist]"
          placeholder="Escribe tu tarea"
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          value={title}
          autoFocus
        />
        <textarea
          required
          className="bg-white p-2 rounded-md font-[Urbanist]"
          placeholder="Escribe la description de la tarea"
          onChange={(e) => {
            setDescription(e.target.value);
          }}
          value={description}
        ></textarea>
        <button className="w-20 bg-indigo-800 rounded-sm p-2 hover:bg-indigo-500 font-[Urbanist] font-semibold">Guardar</button>
      </form>
    </div>
  );
}

export default TaskForm;
