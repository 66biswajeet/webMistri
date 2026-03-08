import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="text-sm text-gray-500">Contact us at</p>
            <p className="text-base font-semibold text-gray-900 mb-4">
              partnerships@webmistri.com
            </p>
            <div className="flex items-center gap-3">
              <input
                placeholder="Enter your email address"
                className="px-4 py-3 rounded-full border border-gray-200 w-full md:w-72"
              />
              <button className="px-5 py-3 rounded-full bg-black text-white">
                Subscribe
              </button>
            </div>
          </div>

          <div className="md:col-span-2 grid grid-cols-3 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-3">Links</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/prebuilt">Prebuilt</Link>
                </li>
                <li>
                  <Link href="/customized">Customized</Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-3">
                More Resources
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  <Link href="/blogs">Blogs</Link>
                </li>
                <li>
                  <Link href="/terms">Terms & Conditions</Link>
                </li>
                <li>
                  <Link href="/privacy">Privacy Policy</Link>
                </li>
              </ul>
            </div>

            <div className="flex items-end justify-end opacity-10">
              <span className="text-8xl font-extrabold tracking-widest">
                WEBMISTRI
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
