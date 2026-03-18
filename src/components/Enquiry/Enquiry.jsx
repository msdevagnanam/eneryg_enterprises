import React from "react";

export default function Enquiry() {
  return (
    <div className="bg-blue-50 py-16 px-6 flex justify-center">

      {/* Center Container */}
      <div className="w-full max-w-5xl">

        {/* FORM */}
        <div className="bg-white shadow-lg rounded-xl p-10">

          <h2 className="text-2xl font-bold text-sky-600 mb-6 text-center">
            Enquiry
          </h2>

          <form className="space-y-4">

            <div>
              <label className="block text-gray-700 mb-1">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Mobile</label>
              <input
                type="text"
                placeholder="Enter your mobile number"
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Requiring Details</label>
              <select
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="">Select an option</option>
                <option>TO BUY</option>
                <option>ABOUT SERVICE</option>
                <option>ABOUT INSTALLATION</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message here"
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
              ></textarea>
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Verification Code</label>
              <input
                type="text"
                placeholder="Enter verification code"
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-sky-600 text-white px-8 py-2 rounded-md hover:bg-cyan-700 transition"
              >
                Submit
              </button>
            </div>

          </form>

        </div>

      </div>

    </div>
  );
}