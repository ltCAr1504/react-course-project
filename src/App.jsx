import TaskForm from "./components/TaskForm";
import Tasks from "./components/TasksList";

function App() {
  return (
    <main className="bg-zinc-900 min-h-screen">
      <div className="container mx-auto p-10 ">
        <TaskForm />
        <Tasks />
      </div>
    </main>
  );
}

export default App;
