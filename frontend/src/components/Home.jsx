import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
  // configure axios for cookies
  axios.defaults.withCredentials = true;
  const [todos, setTodos] = useState([]);

  //useNavigate()
  const navigate = useNavigate();

  // function to fetch data
  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/todos");
      console.log("Data from server: ", response);

      const todos = response.data.todos;
      setTodos(todos);
    } catch (error) {
      if (error.response.data.error === "Not authenticated. Please Login") {
        alert("You are not authenticated. Please login");
        navigate("/"); // login page
      }
    }
  };

  // First get data from server
  useEffect(() => {
    fetchData();
  }, []);

  // function for adding new todos
  const handleNewTodo = async (e) => {
    // prevent page reload on submission
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3000/api/addTodo", {
        title: e.target.todo.value,
      });

      setTodos((todos) => [...todos, response.data.todo]);
    } catch (error) {
      console.log("error: ", error);
    } finally {
      e.target.todo.value = "";
    }
  };

  // handle delete todo
  const handleDeleteTodo = async (_id) => {
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/todos/${_id}`
      );
      console.log("Delete process data: ", response.data.todo);

      setTodos(todos.filter((todo) => todo._id !== response.data.todo._id));
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  // handle logout
  const handleLogout = async () => {
    try {
      const response = await axios.post("http://localhost:3000/api/logout");
      navigate("/"); // redirect to login page
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100">
        <header className="bg-white shadow">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">My Todos</h1>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Add New Todo
            </h2>
            <form onSubmit={handleNewTodo} className="flex gap-2">
              <input
                type="text"
                name="todo"
                required
                placeholder="What needs to be done?"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700"
              >
                Add
              </button>
            </form>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl text-center font-semibold text-gray-800 mb-4">
              {todos.length === 0 ? "No todos" : "Your todos"}
            </h2>
            {todos.map((todo) => (
              <div
                key={todo._id}
                className="flex items-center  justify-between p-4 border-b border-gray-200"
              >
                <div className="flex items-center gap-3">
                  <span className="text-gray-800">{todo.title}</span>
                </div>
                <button
                  onClick={() => handleDeleteTodo(todo._id)}
                  className="text-red-600 cursor-pointer px-2 py-1 hover:text-white hover:bg-red-400 font-medium"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}

export default Home;
