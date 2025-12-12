'use client';

import { useState } from 'react';

import { useRouter, useSearchParams } from 'next/navigation';

export default function CreateNewPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token'); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!token) {
        setError('Security token missing. Please try the reset link again.');
        return;
    }
    if (password !== confirmPassword || password.length < 8) {
      setError('Passwords must match and be at least 8 characters long.');
      return;
    }

   
    console.log(`Resetting password with token: ${token}`);
    
   
    alert('Password successfully reset! You can now log in.');
    router.push('/login');
    
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white shadow-lg">
        <div className="w-full max-w-md">
          <button
            onClick={() => back()}
            className="mb-6 text-gray-600 hover:text-gray-900 cursor-pointer text-xl font-bold transition-colors"
            
          >
             &larr; Back 
          </button>
          <h1 className="text-3xl font-bold mb-4 text-gray-900">
            Create new password
          </h1>
          <p className="text-gray-900 mb-8 text-sm">
            Set your new password with a combination of letters and numbers to maintain security.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <input type={showPassword ? 'text' : 'password'} placeholder="Password"
                className="w-full px-4 py-3 border border-gray-300 rounded-md"
                value={password} onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <input type={showPassword ? 'text' : 'password'} placeholder="Confirm"
                className="w-full px-4 py-3 border border-gray-300 rounded-md"
                value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <div className="mb-6 flex items-center">
              <input type="checkbox" id="show-pass" className="h-4 w-4" checked={showPassword} onChange={() => setShowPassword(!showPassword)} />
              <label htmlFor="show-pass" className="ml-2 block text-sm text-gray-900">Show password</label>
            </div>

            {error && <p className="mt-2 mb-4 text-sm text-red-600">{error}</p>}

            <button type="submit" disabled={!password || !confirmPassword}
              className="w-full bg-gray-800 text-white py-3 rounded-md hover:bg-gray-700 disabled:opacity-50">
              New password
            </button>
          </form>
        </div>
      </div>
      
     
      <div className= "bg-[url(/Biker.png)]   w-full  bg-gray-200 relative bg-cover bg-no-repeat bg-center rounded-lg" > </div>
    </div>
  );
}