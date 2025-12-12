    'use client'; 

    import { useState } from 'react';
   
    import { useRouter } from 'next/navigation'; 

    export default function CreatePasswordPage({ next, back }) {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter(); 
   
    const handleSubmit = async (e) => {
        e.preventDefault(); 

        
try {
    alert('Signup successfully! (Welcome abroad!)');
    if (next) next(); 
    router.push('/dashboard'); 
} catch (apiError) {
    setError('An unexpected error occurred. Please try again.');
    console.error('Set password API error:', apiError);
}
        setError(''); 
        if (!password || !confirmPassword) {
        setError('Both password fields are required.');
        return;
        }
        if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
        }
        if (password.length < 8) {
        setError('Password must be at least 8 characters long.');
        return;
        }
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/; 
        if (!passwordRegex.test(password)) {
        setError('Password must contain at least one letter, one number, and be 8 characters long.');
        return;
        }
        console.log('Attempting to set password...');
        try {
        alert('Signup successfully! (Welcome abroad!)');
        router.push('/dashboard'); 
        } catch (apiError) {
        setError('An unexpected error occurred. Please try again.');
        console.error('Set password API error:', apiError);
        }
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
                Create a strong password
            </h1>
            <p className="text-gray-900 mb-8">
                Create a strong password with letters, numbers.
                
            </p>

            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                <label htmlFor="password" className="sr-only">
                    Password
                </label>
                <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                </div>

                <div className="mb-4">
                <label>
                    Confirm
                </label>
                <input
                    type={showPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Confirm"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
                </div>

                <div className="mb-6 flex items-center">
                <input
                    type="checkbox"
                    id="showPassword"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    checked={showPassword}
                    onChange={() => setShowPassword(!showPassword)}
                />
                <label htmlFor="showPassword" className="ml-2 block text-sm text-gray-900 cursor-pointer">
                    Show password
                </label>
                </div>

                {error && (
                <p className="mt-2 mb-4 text-sm text-red-600">{error}</p>
                )}

                <button
                type="submit"
                className= "w-full bg-gray-800 text-white py-3 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 cursor-pointer"  onClick={next} 
                >
                Submit
                </button>
            </form>

            <p className="mt-6 text-center text-gray-600">
                Already have an account?{' '}
                <a href="http://localhost:3000/Login" className="text-blue-600 hover:underline" >
                Log in
                </a>
            </p>
            </div>
        </div>

    <div className= "bg-[url(/Biker.png)]   w-full  bg-gray-200 relative bg-cover bg-no-repeat bg-center rounded-lg" > </div>
        </div>
    );
    }