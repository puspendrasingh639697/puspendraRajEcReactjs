import React, { useState } from "react";

function MegaMenupags() {
  const [isOpen, setIsOpen] = useState(false);
  // Note: isOpen state in MegaMenupags is redundant since Header controls visibility, 
  // but we'll keep the hover logic inside for demonstration of a nested dropdown (Company).

  return (
    // Make the outer div w-full and h-full to fill the space provided by Header's container.
    <div className="bg-white shadow-xl w-full h-full overflow-y-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-2">Full-Page Mega Menu</h2>

        {/* The main content area of the Mega Menu */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Online Stores */}
          <div>
            <h3 className="text-xl font-semibold text-green-600 mb-4 border-b border-gray-100 pb-2">
              Online Stores 🛒
            </h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  E-commerce Platform
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Product Management
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Payment Integration
                </a>
              </li>
            </ul>
          </div>
          
          {/* Column 2: Segmentation */}
          <div>
            <h3 className="text-xl font-semibold text-green-600 mb-4 border-b border-gray-100 pb-2">
              Segmentation 📊
            </h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Customer Analytics
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  User Segmentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Behavioral Tracking
                </a>
              </li>
            </ul>
          </div>
          
          {/* Column 3: Marketing CRM */}
          <div>
            <h3 className="text-xl font-semibold text-green-600 mb-4 border-b border-gray-100 pb-2">
              Marketing CRM 📧
            </h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Campaign Management
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Email Marketing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Lead Generation
                </a>
              </li>
            </ul>
          </div>
          
          {/* Column 4: Resources/Image/Banner (Example of richer content) */}
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-700 mb-4">
              Featured Deal! ✨
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Get up to 30% off on all dairy and fresh produce this week.
            </p>
            <a href="/deals" className="inline-block bg-green-600 text-white px-4 py-2 text-sm font-medium rounded hover:bg-green-700 transition">
              Shop Now
            </a>
            {/* You can add an image here using an <img> tag if you had one */}
          </div>

        </div>
        
        {/* Simple Footer/More links if needed */}
        <div className="mt-8 pt-4 border-t border-gray-200">
            <p className="text-center text-sm text-gray-500">
                Explore hundreds of categories in your NEST MART.
            </p>
        </div>
      </div>
    </div>
  );
}

export default MegaMenupags;