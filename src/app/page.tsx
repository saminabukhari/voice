import React from 'react';
import Head from 'next/head';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-rose-500">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tighter">WASEEM<span className="text-rose-500 text-3xl">.</span></h1>
          <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest">
            <a href="#home" className="hover:text-rose-500 transition">Home</a>
            <a href="#about" className="hover:text-rose-500 transition">About</a>
            <a href="#services" className="hover:text-rose-500 transition">Services</a>
            <a href="#contact" className="rgb-border px-4 py-1 rounded-full text-xs">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-rose-500 font-semibold tracking-widest uppercase">Fashion Boutique Owner</span>
            <h2 className="text-6xl md:text-8xl font-extrabold mt-4 leading-none">Waseem Bukhari</h2>
            <p className="mt-6 text-zinc-400 max-w-md text-lg">
              Redefining modern elegance through curated fashion and bespoke design experiences.
            </p>
            <div className="mt-10 flex gap-4">
              <button className="bg-rose-600 hover:bg-rose-700 px-8 py-4 rounded-none font-bold transition">VIEW COLLECTION</button>
              <button className="border border-zinc-700 hover:border-white px-8 py-4 rounded-none font-bold transition">BOOK CONSULT</button>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 .bg-gradient-to-r from-rose-500 to-blue-500 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <img 
              src="/waseem-bukhari.jpeg" 
              alt="Waseem Bukhari" 
              className="relative rounded-lg object-cover w-full h-[500px/] grayscale hover:grayscale-0 transition duration-500"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-bold mb-12">The Vision</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 border border-zinc-800 hover:bg-zinc-800 transition">
              <h4 className="text-xl font-bold mb-4 text-rose-500">Modern Aesthetic</h4>
              <p className="text-zinc-400">Minimalism meets bold expression in every piece we curate.</p>
            </div>
            {/* Repeat for other details */}
          </div>
        </div>
      </section>

      {/* Fashion Showcase (Services/Gallery) */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <h3 className="text-4xl font-bold">Latest Pieces</h3>
            <p className="text-zinc-500">2026 Collection</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <img src="/wedding.jpeg" className="w-full h-96 object-cover hover:scale-[1.02] transition" alt="Fashion 1" />
            <img src="/white.jpeg" className="w-full h-96 object-cover hover:scale-[1.02] transition" alt="Fashion 2" />
            <img src="/mehndi.jpeg" className="w-full h-96 object-cover hover:scale-[1.02] transition" alt="Fashion 3" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t border-zinc-800">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h3 className="text-5xl font-bold mb-8">Ready to Collaborate?</h3>
          <p className="text-zinc-400 mb-12">Connect with Waseem Bukhari for exclusive fittings and brand inquiries.</p>
          <form className="space-y-4">
            <input type="text" placeholder="Name" className="w-full bg-zinc-900 border border-zinc-800 p-4 focus:outline-none focus:border-rose-500 transition" />
            <input type="email" placeholder="Email" className="w-full bg-zinc-900 border border-zinc-800 p-4 focus:outline-none focus:border-rose-500 transition" />
            <textarea placeholder="Message" rows={4} className="w-full bg-zinc-900 border border-zinc-800 p-4 focus:outline-none focus:border-rose-500 transition"></textarea>
            <button className="w-full py-4 rgb-border font-bold tracking-widest uppercase hover:bg-white hover:text-black transition">Send Message</button>
          </form>
        </div>
      </section>

      <footer className="py-10 text-center text-zinc-600 text-sm">
        © 2026 Waseem Bukhari Fashion Boutique. All Rights Reserved.
      </footer>
    </div>
  );
};

export default Portfolio;