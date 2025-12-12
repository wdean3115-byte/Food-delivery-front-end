'use client'; 

import { useState } from 'react';
import { useRouter } from 'next/navigation'; 
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter(); 

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    setError(''); 

   
    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

  
    console.log('Attempting to log in with:', { email, password });
    try {
      
      

    } catch (apiError) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Login API error:', apiError);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
     
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white shadow-lg">
        <div className="w-full max-w-md">
          
          <button
            onClick={() => back()}
            className="mb-6 text-gray-600 hover:text-gray-900"
          >
             &larr; Back 
          </button>

          <h1 className="text-3xl font-bold mb-4 text-gray-800">
            Log in
          </h1>
          <p className="text-gray-600 mb-8">
            Log in to enjoy your favorite dishes.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="example@gamil.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-2"> 
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Foody01021" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            
            <div className="mb-6 text-right"> 
              <a href="http://localhost:3000/Forgotpassword" className="text-blue-600 text-sm hover:underline">
                Forgot password?
              </a>
            </div>

            {error && (
              <p className="mt-2 mb-4 text-sm text-red-600">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-gray-800 text-white py-3 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 cursor-pointer" 
            >
              Submit
            </button>
          </form>

          <p className="mt-6 text-center text-gray-600">
            Do not have an account?{' '}
            <a href="http://localhost:3000/Signup" className="text-blue-600 hover:underline">
              Sign up
            </a>
          </p>
        </div>  
      </div>

     
      <div className= "bg-[url(/Biker.png)]   w-full  bg-gray-200 relative bg-cover bg-no-repeat bg-center rounded-lg" > </div>
    </div>
  );
}