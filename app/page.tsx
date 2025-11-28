// src/app/page.tsx
"use client"; // ← THIS LINE FIXES THE ERROR

import { useEffect } from 'react';

export default function Home() {
  // Quick Exit with ESC key + redirect to Google
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        window.location.href = 'https://www.google.com';
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <>
      {/* Quick Exit Button */}
      <a
        href="https://www.google.com"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-full shadow-2xl font-bold text-lg transition-all"
      >
        Quick Exit
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">2K</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-purple-800">2koSafe Haven</h1>
              <p className="text-xs text-purple-600 uppercase tracking-wider">Gender-Based Violence Support</p>
            </div>
          </div>
          <div className="text-red-600 font-bold text-lg">Emergency: 0800 428 428</div>
        </div>

        <nav className="bg-purple-800 text-white">
          <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
            <ul className="hidden md:flex gap-10 text-lg font-medium">
              {["HOME", "ABOUT GBV", "RESOURCES", "REPORT CASE", "SUPPORT COMMUNITY"].map((item) => (
                <li key={item}><a href="#" className="hover:text-yellow-300 transition">{item}</a></li>
              ))}
            </ul>
            <button className="bg-yellow-400 text-purple-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition">
              GET STARTED
            </button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700 flex items-center text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 py-20">
          <div>
            <h2 className="text-5xl lg:text-7xl font-black leading-tight">
              Your Safety,<br />Your Support,<br />Your Future
            </h2>
            <p className="mt-8 text-xl lg:text-2xl leading-relaxed opacity-90">
              A safe haven for survivors of gender-based violence. Access confidential support,
              resources, and a community that understands. <strong>You are not alone.</strong>
            </p>
            <div className="mt-12 flex flex-col sm:flex-row gap-6">
              <button className="bg-yellow-400 text-purple-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 transition">
                Get Help Now
              </button>
              <button className="border-2 border-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-purple-900 transition">
                Learn More
              </button>
            </div>
          </div>
          <div className="hidden lg:block bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-3xl w-full h-96" />
        </div>
      </section>

      {/* Safety Notice Bar */}
      <div className="bg-amber-50 border-y border-amber-200 py-3">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-2 text-amber-800 text-sm font-medium">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          Safety Notice: This platform provides confidential support for survivors. Quick Exit button available (ESC key) • No browsing history stored • Your privacy is protected
        </div>
      </div>

      {/* Services Row 1 */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">Comprehensive Support Services</h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">Access a wide range of resources designed to support your journey to safety and healing</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-7xl mx-auto px-6">
          {/* Emergency Support */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
            <div className="h-2 bg-red-600"></div>
            <div className="p-8 lg:p-10 text-center">
              <div className="w-20 h-20 mx-auto bg-red-100 rounded-3xl flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Emergency Support</h3>
              <p className="text-gray-600 leading-relaxed mb-6">24/7 crisis hotlines, panic button, and location-based emergency services.<br />Immediate help when you need it most.</p>
              <a href="#" className="text-red-600 font-bold text-lg hover:text-red-700 transition flex items-center justify-center gap-2">Access Now →</a>
            </div>
          </div>
          {/* Safety Planning */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
            <div className="h-2 bg-purple-600"></div>
            <div className="p-8 lg:p-10 text-center">
              <div className="w-20 h-20 mx-auto bg-purple-100 rounded-3xl flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Safety Planning</h3>
              <p className="text-gray-600 leading-relaxed mb-6">Interactive checklists, digital safety tips, and downloadable plans to help you prepare and stay safe.</p>
              <a href="#" className="text-purple-600 font-bold text-lg hover:text-purple-700 transition flex items-center justify-center gap-2">Create Plan →</a>
            </div>
          </div>
          {/* Support Community */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
            <div className="h-2 bg-blue-600"></div>
            <div className="p-8 lg:p-10 text-center">
              <div className="w-20 h-20 mx-auto bg-blue-100 rounded-3xl flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Support Community</h3>
              <p className="text-gray-600 leading-relaxed mb-6">Connect with others in a moderated, safe space. Share experiences, find support, and know you’re not alone.</p>
              <a href="#" className="text-blue-600 font-bold text-lg hover:text-blue-700 transition flex items-center justify-center gap-2">Join Community →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Row 2 */}
      <section className="py-24 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-7xl mx-auto px-6">
          {/* Education & Resources */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
            <div className="h-2 bg-blue-600"></div>
            <div className="p-8 lg:p-10 text-center">
              <div className="w-20 h-20 mx-auto bg-blue-100 rounded-3xl flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Education & Resources</h3>
              <p className="text-gray-600 leading-relaxed mb-6">Learn about different types of abuse, your legal rights, and access survivor stories and helpful information.</p>
              <a href="#" className="text-blue-600 font-bold text-lg hover:text-blue-700 transition flex items-center justify-center gap-2">Learn More →</a>
            </div>
          </div>
          {/* Local Services */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
            <div className="h-2 bg-green-600"></div>
            <div className="p-8 lg:p-10 text-center">
              <div className="w-20 h-20 mx-auto bg-green-100 rounded-3xl flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Local Services</h3>
              <p className="text-gray-600 leading-relaxed mb-6">Find shelters, counseling services, legal aid, and support organizations in your area.</p>
              <a href="#" className="text-green-600 font-bold text-lg hover:text-green-700 transition flex items-center justify-center gap-2">Find Help →</a>
            </div>
          </div>
          {/* Private Journal */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
            <div className="h-2 bg-orange-500"></div>
            <div className="p-8 lg:p-10 text-center">
              <div className="w-20 h-20 mx-auto bg-orange-100 rounded-3xl flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Private Journal</h3>
              <p className="text-gray-600 leading-relaxed mb-6">Document your journey securely with mood tracking and exportable entries. Your story, your space.</p>
              <a href="#" className="text-orange-600 font-bold text-lg hover:text-orange-700 transition flex items-center justify-center gap-2">Start Writing →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-gradient-to-r from-purple-700 to-purple-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          <div><h3 className="text-5xl lg:text-6xl font-black">24/7</h3><p className="mt-2 text-lg lg:text-xl opacity-90">Support Available</p></div>
          <div><h3 className="text-5xl lg:text-6xl font-black">100%</h3><p className="mt-2 text-lg lg:text-xl opacity-90">Confidential</p></div>
          <div><h3 className="text-5xl lg:text-6xl font-black">1000+</h3><p className="mt-2 text-lg lg:text-xl opacity-90">Survivors Helped</p></div>
          <div><h3 className="text-5xl lg:text-6xl font-black">Safe</h3><p className="mt-2 text-lg lg:text-xl opacity-90">Secure Platform</p></div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">You Deserve Safety and Support</h2>
          <p className="mt-6 text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Take the first step towards healing. Whether you need immediate help or ongoing support, we’re here for you every step of the way.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-8 justify-center items-center">
            <button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-12 py-5 rounded-full font-bold text-xl shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-purple-800 transition-all transform hover:scale-105">
              GET STARTED TODAY
            </button>
            <button className="bg-red-600 text-white px-12 py-5 rounded-full font-bold text-xl shadow-lg hover:bg-red-700 transition-all transform hover:scale-105">
              EMERGENCY HELP NOW
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center text-2xl font-bold">2K</div>
                <h3 className="text-2xl font-bold">2koSafe Haven</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">Supporting survivors of gender-based violence with compassion and care.</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About GBV</a></li>
                <li><a href="#" className="hover:text-white transition">Resources</a></li>
                <li><a href="#" className="hover:text-white transition">Emergency</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Community</a></li>
                <li><a href="#" className="hover:text-white transition">Safety Planning</a></li>
                <li><a href="#" className="hover:text-white transition">Journal</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <p className="font-semibold text-white">Emergency: 0800 428 428</p>
                <p>USSD: *120*7867#</p>
                <p className="text-sm">By MwaraMathias</p>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            © 2024 2koSafe Haven. All rights reserved. Your safety is our priority.
          </div>
        </div>
      </footer>
    </>
  );
}