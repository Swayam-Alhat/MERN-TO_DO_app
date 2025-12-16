import React, { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  // configure axios for cookies
  axios.defaults.withCredentials = true;

  // useRef for error div
  const errorBoxRef = useRef(null);

  // initialize useNavigate hook
  const navigate = useNavigate();

  // Show error box message  from server
  const showError = (message) => {
    errorBoxRef.current.innerText = message;
    errorBoxRef.current.classList.add("bg-red-200");
    setTimeout(() => {
      errorBoxRef.current.innerText = "";
      errorBoxRef.current.classList.remove("bg-red-200");
    }, 3000);
  };

  // handle login
  const handleSubmit = async (e) => {
    // prevent page reload
    e.preventDefault();

    // access form data
    const form = e.target;

    // send data to server
    try {
      const data = await axios.post("http://localhost:3000/api/login", {
        email: form.email.value,
        password: form.password.value,
      });

      console.log("Data: ", data);

      if (data) {
        // navigate to Home
        navigate("/home");
      }
    } catch (error) {
      // log error
      console.log("error from server :", error);
      // show error on UI
      showError(error.response.data.error);
    } finally {
      // clear input feilds
      form.email.value = "";
      form.password.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-md w-full max-w-md p-8">
        <h2
          ref={errorBoxRef}
          className="text-center py-3  text-red-600 font-semibold text-xl my-2"
        ></h2>
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Login
        </h1>
        <form
          action="#"
          onSubmit={handleSubmit}
          className="flex flex-col gap-2"
        >
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            required
            className="border-2 p-2 rounded-md"
          />
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            required
            className="border-2 p-2 rounded-md"
          />
          <button
            type="submit"
            className="font-semibold cursor-pointer bg-blue-600 hover:bg-blue-700 py-2 text-amber-50 rounded-md"
          >
            Login
          </button>
        </form>
        <p className="my-2 text-gray-700 text-center">
          Don't have account{" "}
          <Link
            to="/signup"
            className="font-semibold hover:underline cursor-pointer"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
