
import React, { useState } from 'react';
import Icon from './common/Icon';

interface HeroProps {
  onSearch: (query: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <div className="relative h-[60vh] min-h-[400px] bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/foodhero/1920/1080')" }}>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">Discover Deliciousness</h1>
        <p className="text-lg md:text-xl max-w-2xl mb-8 drop-shadow-md">
          Find the perfect recipe for any occasion, powered by AI. Just type an ingredient and explore!
        </p>
        <form onSubmit={handleSubmit} className="w-full max-w-xl bg-white/20 backdrop-blur-sm p-2 rounded-full shadow-2xl flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., chicken, avocado, chocolate..."
            className="w-full bg-transparent text-white placeholder-gray-200 border-none focus:ring-0 px-4 py-2 text-lg"
          />
          <button type="submit" className="bg-orange-500 text-white rounded-full p-3 hover:bg-orange-600 transition-colors duration-300 flex-shrink-0">
            <Icon name="search" className="w-6 h-6" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Hero;
