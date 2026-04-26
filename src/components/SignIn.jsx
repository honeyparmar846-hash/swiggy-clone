import React from "react";

const SignIn = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-500/10">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
        
        
        <div className="flex justify-center mb-6">
          <img 
            src="images/Swiggy-logo.png"
            alt="Swiggy Logo"
            className="w-20"
          />
        </div>

        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Welcome Back 👋  
        </h2>

        
        <form className="space-y-5">
          <div>
            <label className="block text-gray-700 font-medium">Email</label>
            <input
              type="email"
              className="w-full mt-2 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium">Password</label>
            <input
              type="password"
              className="w-full mt-2 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-xl text-lg font-semibold transition-all"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          New to Swiggy?{" "}
          <span className="text-orange-500 font-semibold cursor-pointer">
            Create an account
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
