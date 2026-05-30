import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuFeatured from './components/MenuFeatured';
import Footer from './components/Footer'; // <-- 1. Impor komponen Footer di sini

function App() {
  return (
    <div className="min-h-screen bg-neutral-50 antialiased selection:bg-amber-200">
      <Navbar />
      <Hero />
      <MenuFeatured />
      <Footer /> {/* <-- 2. Letakkan di paling bawah setelah menu */}
    </div>
  );
}

export default App;