import Counter from "./components/Counter/Counter";
import LoginForm from "./components/LoginForm/LoginForm";
import TodoApp from "./components/TodoApp/TodoApp";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Testing Library Demo</h1>

      <h2>Counter App</h2>
      <Counter />

      <h2>Login Form</h2>
      <LoginForm />

      <h2>Todo App</h2>
      <TodoApp />
    </div>
  );
}

export default App;
