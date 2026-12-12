import React, { useState } from 'react';
import { StorageService } from '../services/storage';
import { Destination } from '../types';
import { MapPin, ArrowRight, Compass, ArrowUpRight } from 'lucide-react';

interface DestinationsPageProps {
  onNavigate: (view: string, params?: any) => void;
}

export const DestinationsPage: React.FC<DestinationsPageProps> = ({ onNavigate }) => {
  const allDestinations = StorageService.getDestinations().filter(d => d.published);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Bangladesh', 'Islands', 'Asia', 'Europe', 'Middle East'];

  const filtered = allDestinations.filter(d => {
    const matchesCat = selectedCategory === 'All' || d.category === selectedCategory;
    const matchesQuery = !searchQuery || 
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="bg-white min-h-screen">
      {/* Editorial Page Banner */}
      <section className="page-banner-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-2">
            <button type="button" onClick={() => onNavigate('home')} className="hover:text-white transition cursor-pointer">
              Home
            </button>
            <span>/</span>
            <span className="text-slate-200">Destinations</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-3 font-display tracking-tight">
            Explore Destinations
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            From the world’s longest natural sea beach at Cox's Bazar to the misty cloudscapes of Sajek and royal Alpine heights.
          </p>
        </div>
      </section>

      {/* Main Filter & Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Controls Bar: Segmented Categories + Search */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-slate-100">
          
          <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl border border-slate-200/60 overflow-x-auto max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-white/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="w-full md:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destinations..."
              className="w-full px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
            />
          </div>
        </div>

        {/* Counter */}
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-8">
          Showing {filtered.length} of {allDestinations.length} destinations
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((dest) => (
              <div
                key={dest.id}
                onClick={() => onNavigate('destination-details', { id: dest.id })}
                className="group relative rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500 cursor-pointer h-96 bg-slate-900 border border-slate-200/60"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out opacity-90"
                />
                <div className="card-scrim absolute inset-0" />

                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                  <span className="text-[11px] font-bold text-white/90 uppercase tracking-wider bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                    {dest.category}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="flex items-center gap-1 text-[11px] text-blue-300 font-semibold mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{dest.country}</span>
                  </div>
                  <h3 className="text-2xl font-bold font-display text-white group-hover:text-amber-200 transition">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-1 leading-relaxed">
                    {dest.tagline}
                  </p>
                  <div className="mt-3 text-[11px] font-semibold text-amber-300 flex items-center gap-1">
                    <span>Explore tour packages</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-slate-50 rounded-2xl p-12 text-center border border-slate-200">
            <Compass className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">No destinations found</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">Try clearing your search query or choosing another region.</p>
            <button
              type="button"
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}

      </section>
    </div>
  );
};
