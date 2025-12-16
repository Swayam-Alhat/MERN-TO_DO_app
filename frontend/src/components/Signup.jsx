import React from "react";
import axios from "axios";

function Signup() {
  // configure axios for cookies
  axios.defaults.withCredentials = true;

  // handles sign up
  const handleSignup = async (e) => {
    // prevents default behaviour of browser. for form, its reload. so it prevents reload.
    e.preventDefault();

    // access form data
    const form = e.target;

    // send data to server
    try {
      const data = await axios.post("http://localhost:3000/api/signup", {
        name: form.name.value,
        email: form.email.value,
        password: form.password.value,
      });

      console.log("Data from server: ", data);
    } catch (error) {
      console.log("Error from server:", error);
    } finally {
      // clear all fields
      form.name.value = "";
      form.email.value = "";
      form.password.value = "";
    }
  };
  return (
    <>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-md w-full max-w-md p-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Sign Up
          </h1>

          <form
            action="#"
            onSubmit={handleSignup}
            className="flex flex-col gap-2"
          >
            <label htmlFor="">Name</label>
            <input
              type="text"
              name="name"
              required
              className="border-2 p-2 rounded-md"
            />
            <label htmlFor="">Email</label>
            <input
              type="email"
              name="email"
              required
              className="border-2 p-2 rounded-md"
            />
            <label htmlFor="">Password</label>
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
              Sign up
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Signup;
