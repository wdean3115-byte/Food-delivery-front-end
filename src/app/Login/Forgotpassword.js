'use client';


import { useSearchParams } from 'next/navigation';

export default function PasswordVerifyPage() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || 'your email'; 

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white shadow-lg">
        <div className="w-full max-w-md text-center">
          <h1 className="text-3xl font-bold mb-4 text-gray-800">
            Please verify your Email
          </h1>
          <p className="text-gray-600 mb-8">
            We have sent an email to **{email}** to verify your account. Click the link in the email to verify your account.
          </p>

          <a href="/forgot-password" className="w-full inline-block bg-gray-800 text-white py-3 rounded-md hover:bg-gray-700">
            Resend email
          </a>
        </div>
      </div>
      
      
      <div className= "bg-[url(/Biker.png)]   w-full  bg-gray-200 relative bg-cover bg-no-repeat bg-center rounded-lg" > </div>
    </div>
  );
}