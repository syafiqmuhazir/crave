import React from 'react';
// Menggunakan nama ikon standar yang didukung penuh oleh versi terbaru
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 pt-20 pb-10 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid Utama */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-neutral-900">
          
          {/* Kolom 1: Brand & Tentang */}
          <div className="space-y-5">
            <span className="text-2xl font-bold tracking-wider text-white">
              CRAVE<span className="text-amber-500">.</span>
            </span>
            <p className="text-sm leading-relaxed text-neutral-500">
              Menyajikan kebahagiaan lewat hidangan premium pilihan. Kami percaya bahwa makanan yang baik dikerjakan dengan penuh gairah dan bahan terbaik.
            </p>
            
            {/* Tautan Sosial Media Premium (Menggunakan Teks untuk Menghindari Isu Cache Ikon) */}
            <div className="flex space-x-3 pt-2 text-xs font-semibold tracking-wider uppercase">
              <a href="#" className="px-3 py-1.5 bg-neutral-900 rounded-md text-white hover:bg-amber-500 hover:text-neutral-950 transition-all">
                Instagram
              </a>
              <a href="#" className="px-3 py-1.5 bg-neutral-900 rounded-md text-white hover:bg-amber-500 hover:text-neutral-950 transition-all">
                Facebook
              </a>
            </div>
          </div>

          {/* Kolom 2: Tautan Navigasi */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold tracking-wider text-sm uppercase">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {['Home', 'Menu', 'Our Story', 'Book a Table'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g, '')}`} className="hover:text-amber-500 transition-colors flex items-center gap-1 group">
                    <span>{item}</span>
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all transform translate-y-0.5 group-hover:-translate-y-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Jam Operasional */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold tracking-wider text-sm uppercase">Opening Hours</h4>
            <ul className="space-y-3 text-sm text-neutral-500">
              <li className="flex justify-between border-b border-neutral-900 pb-1.5">
                <span className="text-neutral-400">Mon - Fri</span>
                <span className="text-amber-500 font-medium">10:00 - 22:00</span>
              </li>
              <li className="flex justify-between border-b border-neutral-900 pb-1.5">
                <span className="text-neutral-400">Saturday</span>
                <span className="text-amber-500 font-medium">09:00 - 23:00</span>
              </li>
              <li className="flex justify-between">
                <span className="text-neutral-400">Sunday</span>
                <span className="text-amber-500 font-medium">09:00 - 21:00</span>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Kontak & Lokasi */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold tracking-wider text-sm uppercase">Contact Info</h4>
            <ul className="space-y-3 text-sm text-neutral-500">
              <li className="leading-relaxed">
                <span className="text-amber-500 font-medium block text-xs uppercase tracking-md">Location</span>
                Jl. Jend. Sudirman No. 123, Pusat Kota, Brebes
              </li>
              <li>
                <span className="text-amber-500 font-medium block text-xs uppercase tracking-md">Phone</span>
                +62 812-3456-7890
              </li>
            </ul>
          </div>

        </div>

        {/* Hak Cipta / Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs text-neutral-600 gap-4">
          <p>© {new Date().getFullYear()} CRAVE Restaurant. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-neutral-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}