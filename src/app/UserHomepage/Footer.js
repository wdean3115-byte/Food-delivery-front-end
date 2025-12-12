

import React from 'react';
import Logo from '../../../components/Logo';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-0">

      {/* 1. Top Red Bar: Fixed Spacing and Text */}
      <div className="bg-red-600 py-3 px-6 text-center font-bold text-sm sm:text-base tracking-wider">
        <div className="max-w-7xl mx-auto flex justify-around overflow-hidden whitespace-nowrap">
          <span className="mr-6">Fresh fast delivered</span>
          <span className="mr-6 hidden sm:inline">Fresh fast delivered</span>
          <span className="mr-6">Fresh fast delivered</span>
          <span className="hidden md:inline">Fresh fast delivered</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          
          {/* Column 1: Logo & Company Info */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <Logo /> 
            
            <div className="mt-6 space-y-1">
              
              <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Home</a>
              <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Contact us</a>
              <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Delivery zone</a>
            </div>
          </div>

          
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-gray-200 mb-2">MENU</h4>
            <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Appetizers</a>
            <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Salads</a>
            <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Pizza</a>
            <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Lunch favorites</a>
            <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Main dishes</a>
          </div>
          
          
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-gray-200 mb-2 invisible sm:visible">.</h4> {/* Hidden title for alignment */}
            <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Side dish</a>
            <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Brunch</a>
            <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Desserts</a>
            <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Beverages</a>
            <a href="#" className="block text-gray-400 hover:text-red-500 text-sm transition duration-150">Fish & Sea foods</a>
          </div>

         
          <div className="col-span-2 md:col-span-2 md:pl-10">
            <h4 className="text-sm font-semibold text-gray-200 mb-2">FOLLOW US</h4>
            <div className="flex space-x-4">
                {/* Assuming you have components or imported icons for Facebook/Instagram */}
                <a href="#" className="text-white hover:text-red-500 transition duration-150">
                    {/* Placeholder for Facebook icon */}
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M12 2C6.477 2 2 6.477 2 12c0 5.084 3.738 9.31 8.618 9.803V14.73h-2.54V11.23h2.54V8.753c0-2.508 1.493-3.89 3.777-3.89 1.094 0 2.24.192 2.24.192v2.46h-1.248c-1.242 0-1.637.77-1.637 1.564v1.876h2.773l-.443 3.5h-2.33V21.803C18.262 21.31 22 17.084 22 12c0-5.523-4.477-10-10-10z"/></svg>
                </a>
                <a href="#" className="text-white hover:text-red-500 transition duration-150">
                    {/* Placeholder for Instagram icon */}
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M12 2.163c3.2 0 3.586.012 4.85.068 1.144.05 1.77.234 2.228.418.498.204.898.504 1.25.856.354.354.654.752.858 1.25.184.458.368 1.084.418 2.228.056 1.264.068 1.65.068 4.85 0 3.2-.012 3.586-.068 4.85-.05 1.144-.234 1.77-.418 2.228-.204.498-.504.898-.856 1.25-.354.354-.752.654-1.25.858-.458.184-1.084.368-2.228.418-1.264.056-1.65.068-4.85.068-3.2 0-3.586-.012-4.85-.068-1.144-.05-1.77-.234-2.228-.418-.498-.204-.898-.504-1.25-.856-.354-.354-.654-.752-.858-1.25-.184-.458-.368-1.084-.418-2.228-.056-1.264-.068-1.65-.068-4.85 0-3.2.012-3.586.068-4.85.05-1.144.234-1.77.418-2.228.204-.498.504-.898.856-1.25.354-.354.752-.654 1.25-.858.458-.184 1.084-.368 2.228-.418 1.264-.056 1.65-.068 4.85-.068zm0-2.163c-3.266 0-3.674.013-4.94.069-1.31.058-2.124.264-2.812.548-.737.3-1.378.784-2.022 1.428-.644.644-1.13 1.284-1.428 2.022-.284.688-.49 1.502-.548 2.812-.056 1.266-.069 1.674-.069 4.94s.013 3.674.069 4.94c.058 1.31.264 2.124.548 2.812.3.737.784 1.378 1.428 2.022.644.644 1.284 1.13 2.022 1.428.688.284 1.502.49 2.812.548 1.266.056 1.674.069 4.94.069s3.674-.013 4.94-.069c1.31-.058 2.124-.264 2.812-.548.737-.3 1.378-.784 2.022-1.428.644-.644 1.13-1.284 1.428-2.022.284-.688.49-1.502.548-2.812.056-1.266.069-1.674.069-4.94s-.013-3.674-.069-4.94c-.058-1.31-.264-2.124-.548-2.812-.3-.737-.784-1.378-1.428-2.022-.644-.644-1.284-1.13-2.022-1.428-.688-.284-1.502-.49-2.812-.548-1.266-.056-1.674-.069-4.94-.069zm0 5.48c-2.484 0-4.5 2.016-4.5 4.5s2.016 4.5 4.5 4.5 4.5-2.016 4.5-4.5-2.016-4.5-4.5-4.5zm0 7.31c-1.55 0-2.81-1.26-2.81-2.81s1.26-2.81 2.81-2.81 2.81 1.26 2.81 2.81-1.26 2.81-2.81 2.81zm5.41-.837c.7 0 1.27-.57 1.27-1.27s-.57-1.27-1.27-1.27-1.27.57-1.27 1.27.57 1.27 1.27 1.27z"/></svg>
                </a>
            </div>
          </div>
        </div>

        
        <div className="mt-12 border-t border-gray-700 pt-8">
          <div className="flex flex-col sm:flex-row justify-between text-xs text-gray-500 space-y-2 sm:space-y-0">
            <p>Copy Right 2025 © Little Bird LLC. </p>
            <div className='flex space-x-4'>
                <a href="#" className="hover:text-red-500">Privacy policy</a>
                <a href="#" className="hover:text-red-500">Terms and condition</a>
                <a href="#" className="hover:text-red-500">Cookie Policy</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;