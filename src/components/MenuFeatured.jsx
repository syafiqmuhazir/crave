import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const MENU_DATA = [
  { id: 1, name: 'Truffle Mushroom Pasta', category: 'mains', price: 'Rp 85.000', img: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=500' },
  { id: 2, name: 'Smoked Salmon Benedict', category: 'brunch', price: 'Rp 75.000', img: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=500' },
  { id: 3, name: 'Matcha Latte Espresso', category: 'drinks', price: 'Rp 38.000', img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=500' },
  { id: 4, name: 'Wagyu Beef Burger', category: 'mains', price: 'Rp 110.000', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=500' },
];

export default function MenuFeatured() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredMenu = activeTab === 'all' 
    ? MENU_DATA 
    : MENU_DATA.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-4xl font-extrabold text-neutral-900 tracking-tight">Our Signature Dishes</h2>
          <p className="text-neutral-500">Dari dapur kami langsung ke meja Anda, dibuat segar setiap pesanan.</p>
          
          {/* Tabs Filter */}
          <div className="flex justify-center gap-2 pt-6 overflow-x-auto pb-2">
            {['all', 'mains', 'brunch', 'drinks'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                  activeTab === tab 
                    ? 'bg-neutral-900 text-white shadow-md' 
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Menu */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredMenu.map((item) => (
            <div key={item.id} className="group relative bg-neutral-50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="aspect-square w-full overflow-hidden bg-neutral-200">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 space-y-2">
                <h3 className="font-bold text-neutral-800 text-lg group-hover:text-amber-600 transition-colors line-clamp-1">{item.name}</h3>
                <div className="flex justify-between items-center pt-2">
                  <span className="font-semibold text-neutral-900">{item.price}</span>
                  <button className="bg-white border border-neutral-200 p-2 rounded-full text-neutral-800 hover:bg-neutral-900 hover:text-white transition-colors shadow-sm">
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}