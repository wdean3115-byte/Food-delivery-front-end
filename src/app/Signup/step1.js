'use client'; 

import { useState } from 'react';
import { useRouter } from 'next/navigation';  

export default function SignupFormstep1({ next }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

 
  const router = useRouter(); 


  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');

    if (!email) {
      setError('Email is required.');
      return;
    }

    console.log('Attempting to sign up with email:', email);
    
    next(); 
  };
  

  return (
    <div className="flex min-h-screen bg-gray-100">
     
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white shadow-lg">
        <div className="w-full max-w-md">
          
          <button className="mb-6 text-gray-600 hover:text-gray-900 cursor-pointer ">
            &larr; 
          </button> 

          <h1 className="text-3xl font-bold mb-4 text-gray-900">
            Create your account
          </h1>
          <p className="text-black-600 mb-8">
            Sign up to explore your favorite dishes.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="email" className="sr-only text-gray-900">
                Enter your email address
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {error && (
                <p className="mt-2 text-sm text-red-600">{error}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full bg-gray-800 text-white py-3 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 cursor-pointer" onClick={()=>next}
            >
              Submit
            </button>
          </form>

          <p className="mt-6 text-center text-gray-600">
            Already have an account?{' '}
            <a href="http://localhost:3000/Login" className="text-blue-600 hover:underline cursor-pointer">
            
              Log in
            </a>
          </p>
        </div>
      </div>

      <div className= "bg-[url(/Biker.png)]   w-full  bg-gray-200 relative bg-cover bg-no-repeat bg-center rounded-lg" > </div>
    </div>
  );
}