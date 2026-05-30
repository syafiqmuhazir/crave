import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-neutral-50 overflow-hidden">
      {/* Efek Gradasi Background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-500/5 rounded-bl-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Teks */}
          <div className="space-y-6 max-w-xl">
            {/* <span className="text-amber-600 font-semibold tracking-widest text-sm uppercase bg-amber-50 px-3 py-1.5 rounded-full inline-block">
              ✨ Crafted with Passion
            </span> */}
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-neutral-900 leading-[1.1]">
              Flavors that tell a <span className="underline decoration-amber-500 decoration-wavy underline-offset-8">story</span>.
            </h1>
            <p className="text-lg text-neutral-500 leading-relaxed">
              Nikmati perpaduan rasa autentik dengan bahan-bahan premium pilihan yang disiapkan khusus untuk memanjakan lidah Anda setiap hari.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a href="#menu" className="bg-neutral-900 text-white px-8 py-4 rounded-full font-medium text-center flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all shadow-lg hover:shadow-xl">
                Explore Menu <ArrowRight size={18} />
              </a>
              <a href="#about" className="border border-neutral-300 text-neutral-700 px-8 py-4 rounded-full font-medium text-center hover:bg-neutral-100 transition-all">
                Book a Table
              </a>
            </div>
          </div>

          {/* Gambar Hero */}
          <div className="relative flex justify-center items-center">
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-amber-400 rounded-full filter blur-3xl opacity-20 animate-pulse" />
            <img 
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800" 
              alt="Premium Food Presentation" 
              className="relative rounded-3xl object-cover w-full max-w-md h-[450px] shadow-2xl transform hover:rotate-2 transition-transform duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
}