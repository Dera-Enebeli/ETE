import React from 'react';

interface NavItem {
  href: string;
  label: string;
}

interface GalleryItem {
  id: number;
  image: string;
}

interface BuyStep {
  id: number;
  title: string;
  instruction: string;
  bgColor: string;
  icon: string;
}

interface FeatureItem {
  id: number;
  icon: string;
  title: string;
  description: string;
}

interface SocialLink {
  id: number;
  name: string;
  image: string;
}

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  
  const navItems: NavItem[] = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#how-to-buy', label: 'How to Buy' },
    { href: '#roadmap', label: 'Roadmap' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 py-4 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">BlueyOnBase</div>
          
          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-700 hover:text-purple-600 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="space-y-1">
              <div className={`w-6 h-0.5 bg-gray-700 transition-all ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-gray-700 transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-gray-700 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
            </div>
          </button>
          
          {/* Desktop menu */}
          <ul className="hidden md:flex gap-8 list-none">
            {navItems.map((item, index) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`font-medium no-underline transition-all hover:scale-110 ${
                    index === 0 ? 'text-blue-600 hover:text-blue-800' :
                    index === 1 ? 'text-purple-600 hover:text-purple-800' :
                    index === 2 ? 'text-pink-600 hover:text-pink-800' :
                    index === 3 ? 'text-green-600 hover:text-green-800' :
                    'text-orange-600 hover:text-orange-800'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <ul className="flex flex-col gap-4 list-none">
              {navItems.map((item, index) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`font-medium no-underline transition-all hover:scale-105 block py-2 ${
                      index === 0 ? 'text-blue-600 hover:text-blue-800' :
                      index === 1 ? 'text-purple-600 hover:text-purple-800' :
                      index === 2 ? 'text-pink-600 hover:text-pink-800' :
                      index === 3 ? 'text-green-600 hover:text-green-800' :
                      'text-orange-600 hover:text-orange-800'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/Copilot_20260211_141449.png')" }}
    >
      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-black/40 z-10"></div>

      {/* Main content */}
      <div className="relative z-20 text-center p-8 max-w-6xl mx-auto">
        {/* Title */}
        <div className="relative mb-16">
          <h1 className="text-6xl md:text-9xl font-comic leading-none animate-pulse">
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              BlueyOnBase
            </span>
          </h1>
        </div>

        {/* Action buttons - left and right */}
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center mb-8">
          <a href="https://dexscreener.com/base/0x4a14c71ad42b821368ccce02a0685db0c4519987" target="_blank" rel="noopener noreferrer" className="bg-purple-600 text-white px-10 py-4 text-2xl font-comic rounded-lg hover:bg-purple-700 transition-colors transform hover:scale-105 transition-transform shadow-lg border-2 border-purple-400">
            BUY NOW
          </a>
          <a href="#about" className="bg-pink-600 text-white px-10 py-4 text-2xl font-comic rounded-lg hover:bg-pink-700 transition-colors transform hover:scale-105 transition-transform shadow-lg border-2 border-pink-400">
            LEARN MORE
          </a>
        </div>

        {/* Contract Address */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <span className="text-white font-comic text-xl">Contract:</span>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 flex items-center gap-2 border border-white/30">
            <span className="text-white font-mono text-sm md:text-base">0x1ceF2e5591AeB84a90711fFa5B80663CF7075F84</span>
            <button 
              className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded text-sm font-comic transition-colors"
              onClick={() => navigator.clipboard.writeText('0x1ceF2e5591AeB84a90711fFa5B80663CF7075F84')}
            >
              Copy
            </button>
          </div>
        </div>

        {/* Stats/Features bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <a href="https://x.com/bluey_on_base" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-blue-700/80 to-purple-800/80 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 border-2 border-blue-600/60 flex flex-col items-center justify-center">
            <div className="text-3xl mb-2">𝕏</div>
            <div className="text-xl font-comic">X</div>
          </a>
          <a href="https://t.me/Blueyonbase_2" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-purple-600/80 to-pink-700/80 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 border-2 border-pink-600/60 flex flex-col items-center justify-center">
            <div className="text-3xl mb-2">✈️</div>
            <div className="text-xl font-comic">Telegram</div>
          </a>
          <a href="https://dexscreener.com/base/0x4a14c71ad42b821368ccce02a0685db0c4519987" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-green-700/80 to-teal-800/80 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 border-2 border-green-600/60 flex flex-col items-center justify-center">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-xl font-comic">DexScreener</div>
          </a>
          <a href="https://www.dextools.io/app/base/pair-explorer/0x4a14c71ad42b821368ccce02a0685db0c4519987?t=1756909166259" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-yellow-600/80 to-orange-600/80 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 border-2 border-yellow-600/60 flex flex-col items-center justify-center">
            <div className="text-3xl mb-2">📈</div>
            <div className="text-xl font-comic">DexTools</div>
          </a>
        </div>
      </div>

      {/* Scrolling indicator */}
        {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white text-xl animate-in z-30">
          <div className="flex flex-col items-center">
            <span className="text-lg font-comic mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">SCROLL DOWN</span>
            <div className="text-3xl bg-gradient-to-b from-yellow-400 to-orange-400 bg-clip-text text-transparent">⬇️</div>
          </div>
        </div> */}
    </section>
  );
};

const Ticker: React.FC = () => {
  return (
    <div className="py-2 overflow-hidden bg-transparent">
      <div className="whitespace-nowrap animate-marquee">
        <span className="text-gray-400 text-lg md:text-xl font-comic mx-8">
          $BlueyOnBase 🚀 $BlueyOnBase 🚀 $BlueyOnBase 🚀 $BlueyOnBase 🚀 $BlueyOnBase 🚀 $BlueyOnBase 🚀 $BlueyOnBase 🚀 $BlueyOnBase 🚀 $BlueyOnBase 🚀 $BlueyOnBase 🚀 $BlueyOnBase 🚀 $BlueyOnBase 🚀 $BlueyOnBase 🚀 $BlueyOnBase 🚀
        </span>
      </div>
    </div>
  );
};

const About: React.FC = () => {
  return (
    <section 
      id="about" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background image as a separate layer */}
      <img 
        src="/ChatGPT Image Feb 14, 2026, 11_30_42 AM.png" 
        alt="About background" 
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      
      {/* Animated overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-purple-900/30 to-pink-900/30 z-10 opacity-0 animate-fade-in" style={{animationDelay: '0.5s', animationFillMode: 'forwards'}}></div>
      
      {/* Floating animated orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-400/60 rounded-full blur-2xl animate-float opacity-0 animate-fade-in" style={{animationDelay: '0.8s', animationFillMode: 'forwards'}}></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/60 rounded-full blur-2xl animate-float-delayed opacity-0 animate-fade-in" style={{animationDelay: '1.1s', animationFillMode: 'forwards'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-pink-400/50 rounded-full blur-2xl animate-pulse-slow opacity-0 animate-fade-in" style={{animationDelay: '1.4s', animationFillMode: 'forwards'}}></div>
      </div>
      
      {/* Content container */}
      <div className="relative z-30 max-w-6xl mx-auto px-4 py-16">
        {/* Speech bubble */}
        <div className="mb-12 animate-slide-up" style={{animationDelay: '0.5s', animationFillMode: 'forwards', opacity: 0}}>
          <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 max-w-2xl mx-auto shadow-2xl border-4 border-purple-400">
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[25px] border-t-purple-400"></div>
            <p className="text-2xl md:text-3xl font-comic text-purple-700 text-center">
              "Hey mate! I'm Bluey, the coolest Blue Heeler on the blockchain!"
            </p>
          </div>
        </div>

        {/* Main content cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Card 1 - Circle */}
          <div className="flex flex-col items-center animate-slide-up transform hover:scale-110 transition-all duration-300" style={{animationDelay: '0.8s', animationFillMode: 'forwards', opacity: 0}}>
            <div className="w-40 h-40 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full shadow-2xl border-4 border-white/30 flex items-center justify-center mb-4 animate-bounce">
              <span className="text-6xl">🐕</span>
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-4 border-purple-400 w-full transform rotate-2 hover:rotate-0 transition-transform">
              <h3 className="text-xl font-comic text-purple-700 text-center mb-3">Born to Fun</h3>
              <p className="text-gray-700 text-center font-comic">Bluey brings the playful energy of Australia's favorite pup to crypto!</p>
            </div>
          </div>
          
          {/* Card 2 - Hexagon-ish */}
          <div className="flex flex-col items-center animate-slide-up transform hover:scale-110 transition-all duration-300" style={{animationDelay: '1s', animationFillMode: 'forwards', opacity: 0}}>
            <div className="w-40 h-40 bg-gradient-to-br from-purple-500 to-pink-600 rounded-[2rem] shadow-2xl border-4 border-white/30 flex items-center justify-center mb-4 animate-pulse">
              <span className="text-6xl">🚀</span>
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-4 border-pink-400 w-full transform -rotate-2 hover:rotate-0 transition-transform">
              <h3 className="text-xl font-comic text-pink-700 text-center mb-3">To the Moon</h3>
              <p className="text-gray-700 text-center font-comic">Join the pack and ride the wave to crypto stardom!</p>
            </div>
          </div>
          
          {/* Card 3 - Diamond */}
          <div className="flex flex-col items-center animate-slide-up transform hover:scale-110 transition-all duration-300" style={{animationDelay: '1.2s', animationFillMode: 'forwards', opacity: 0}}>
            <div className="w-40 h-40 bg-gradient-to-br from-pink-500 to-orange-500 rounded-3xl shadow-2xl border-4 border-white/30 flex items-center justify-center mb-4 rotate-45 hover:rotate-[60deg] transition-transform duration-300">
              <span className="text-6xl -rotate-45">💎</span>
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-4 border-orange-400 w-full transform rotate-1 hover:rotate-0 transition-transform">
              <h3 className="text-xl font-comic text-orange-700 text-center mb-3">Diamond Paws</h3>
              <p className="text-gray-700 text-center font-comic">HODL tight and watch the fun begin!</p>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="text-center animate-slide-up" style={{animationDelay: '1.5s', animationFillMode: 'forwards', opacity: 0}}>
          <div className="inline-block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white text-2xl md:text-4xl font-comic px-8 py-4 rounded-2xl shadow-2xl transform hover:scale-110 transition-transform cursor-default">
            Bluey on Base = Endless Fun! 🎉
          </div>
        </div>
      </div>
    </section>
  );
};

const HowToBuy: React.FC = () => {
  const buySteps: BuyStep[] = [
    {
      id: 1,
      title: 'STEP 1',
      instruction: 'Download Trust Wallet or MetaMask',
      bgColor: 'from-blue-400 to-blue-600',
      icon: '💳',
    },
    {
      id: 2,
      title: 'STEP 2',
      instruction: 'Get ETH on Base Network',
      bgColor: 'from-purple-400 to-purple-600',
      icon: '⛓️',
    },
    {
      id: 3,
      title: 'STEP 3',
      instruction: 'Swap on Base, PancakeSwap or Uniswap',
      bgColor: 'from-pink-400 to-pink-600',
      icon: '🔄',
    },
  ];

  return (
    <section 
      id="how-to-buy" 
      className="w-full py-16 lg:py-24 relative bg-cover bg-center"
      style={{ backgroundImage: "url('/Copilot_20260212_112248.png')" }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="relative z-10 container mx-auto px-4">
        <h2 className="text-5xl md:text-7xl text-center mb-16 font-comic text-white inline-block px-8 py-4 rounded-2xl mx-auto block w-fit shadow-2xl">
          HOW TO BUY
        </h2>
        
        {/* DEX Links */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          <a href="#" className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-xl font-comic text-lg shadow-lg hover:scale-110 transition-transform flex items-center gap-2">
            <span className="text-2xl">🔗</span> Base
          </a>
          <a href="#" className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-6 py-3 rounded-xl font-comic text-lg shadow-lg hover:scale-110 transition-transform flex items-center gap-2">
            <span className="text-2xl">🥞</span> PancakeSwap
          </a>
          <a href="#" className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-xl font-comic text-lg shadow-lg hover:scale-110 transition-transform flex items-center gap-2">
            <span className="text-2xl">🦄</span> Uniswap
          </a>
        </div>

        {/* Buy Button */}
        <div className="flex justify-center mb-16">
          <a href="https://dexscreener.com/base/0x4a14c71ad42b821368ccce02a0685db0c4519987" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-12 py-5 rounded-2xl font-comic text-2xl shadow-2xl hover:scale-110 transition-transform border-4 border-white/30">
            🚀 BUY NOW
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {buySteps.map((step) => (
            <div
              key={step.id}
              className={`bg-gradient-to-br ${step.bgColor} rounded-2xl p-8 shadow-xl transform transition-transform hover:scale-105 text-white border-4 border-white/50`}
            >
              <div className="text-5xl mb-4 text-center">{step.icon}</div>
              <h3 className="text-3xl md:text-4xl font-comic text-white text-center mb-4 drop-shadow-2xl">
                {step.title}
              </h3>
              <p className="text-lg md:text-xl font-comic text-white text-center leading-relaxed font-bold drop-shadow-2xl">
                {step.instruction}
              </p>
            </div>
          ))}
        </div>

        {/* Tokenomics */}
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl text-center mb-12 font-comic text-white inline-block px-8 py-4 rounded-2xl mx-auto shadow-2xl">
            TOKENOMICS
          </h2>
        </div>
        
        {/* Token Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600/90 to-purple-600/90 rounded-2xl p-6 text-center border-2 border-white/30 shadow-xl">
            <div className="text-white/70 text-sm font-comic mb-2">Total Supply</div>
            <div className="text-white text-2xl font-comic">1,000,000,000</div>
          </div>
          <div className="bg-gradient-to-br from-green-600/90 to-teal-600/90 rounded-2xl p-6 text-center border-2 border-white/30 shadow-xl">
            <div className="text-white/70 text-sm font-comic mb-2">LP Burned</div>
            <div className="text-white text-2xl font-comic">✅</div>
          </div>
          <div className="bg-gradient-to-br from-red-600/90 to-pink-600/90 rounded-2xl p-6 text-center border-2 border-white/30 shadow-xl">
            <div className="text-white/70 text-sm font-comic mb-2">Taxes</div>
            <div className="text-white text-2xl font-comic">Zero</div>
          </div>
          <div className="bg-gradient-to-br from-purple-600/90 to-indigo-600/90 rounded-2xl p-6 text-center border-2 border-white/30 shadow-xl">
            <div className="text-white/70 text-sm font-comic mb-2">Contract</div>
            <div className="text-white text-2xl font-comic">Renounced</div>
          </div>
        </div>

        {/* Tax Distribution Chart */}
        <div className="max-w-4xl mx-auto mb-16">
          <h3 className="text-2xl md:text-3xl text-center mb-8 font-comic text-white">Tax Distribution</h3>
          
          {/* Pie Chart Visual */}
          <div className="relative w-64 h-64 mx-auto mb-8">
            <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
              {/* Liquidity 50% - Purple */}
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#8b5cf6" strokeWidth="20" strokeDasharray="125.6 251.2" />
              {/* Community 25% - Green */}
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#10b981" strokeWidth="20" strokeDasharray="62.8 251.2" strokeDashoffset="-125.6" />
              {/* Marketing 15% - Pink */}
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#ec4899" strokeWidth="20" strokeDasharray="37.7 251.2" strokeDashoffset="-188.4" />
              {/* Team 10% - Blue */}
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#3b82f6" strokeWidth="20" strokeDasharray="25.1 251.2" strokeDashoffset="-226.1" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/90 rounded-full w-24 h-24 flex items-center justify-center shadow-lg">
                <span className="text-purple-600 text-3xl font-comic">100%</span>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-purple-500/90 to-violet-600/90 rounded-2xl p-5 text-center border-2 border-white/30 shadow-xl transform hover:scale-105 transition-transform">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-4 h-4 rounded-full bg-purple-500"></div>
                <span className="text-white/80 text-sm font-comic">Liquidity</span>
              </div>
              <div className="text-white text-4xl font-comic">50%</div>
            </div>
            <div className="bg-gradient-to-br from-green-500/90 to-emerald-600/90 rounded-2xl p-5 text-center border-2 border-white/30 shadow-xl transform hover:scale-105 transition-transform">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-4 h-4 rounded-full bg-green-500"></div>
                <span className="text-white/80 text-sm font-comic">Community</span>
              </div>
              <div className="text-white text-4xl font-comic">25%</div>
            </div>
            <div className="bg-gradient-to-br from-pink-500/90 to-rose-600/90 rounded-2xl p-5 text-center border-2 border-white/30 shadow-xl transform hover:scale-105 transition-transform">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-4 h-4 rounded-full bg-pink-500"></div>
                <span className="text-white/80 text-sm font-comic">Marketing</span>
              </div>
              <div className="text-white text-4xl font-comic">15%</div>
            </div>
            <div className="bg-gradient-to-br from-blue-500/90 to-indigo-600/90 rounded-2xl p-5 text-center border-2 border-white/30 shadow-xl transform hover:scale-105 transition-transform">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                <span className="text-white/80 text-sm font-comic">Team</span>
              </div>
              <div className="text-white text-4xl font-comic">10%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Roadmap: React.FC = () => {
  return (
    <section 
      id="roadmap" 
      className="py-16 lg:py-24 relative bg-gradient-to-b from-sky-900 via-purple-900 to-black"
    >
      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-comic text-white inline-block px-8 py-4 rounded-2xl mx-auto shadow-2xl bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
            🗺️ ROADMAP
          </h2>
        </div>
        
        {/* Road */}
        <div className="relative max-w-4xl mx-auto">
          {/* Road line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-4 bg-gray-700 rounded-full"></div>
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-2 bg-yellow-400 dashed"></div>
          
          {/* Stage 1 - Left side */}
          <div className="relative mb-12 flex items-center">
            <div className="w-1/2 pr-12 text-right">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 shadow-xl border-4 border-white/20">
                <h3 className="text-2xl font-comic text-white mb-4">🚀 Stage 1: Launch</h3>
                <ul className="space-y-2 text-white/90 font-comic text-sm">
                  <li>✓ Deploy Bluey on Base</li>
                  <li>✓ Liquidity on DEX</li>
                  <li>✓ Social media setup</li>
                  <li>✓ Airdrops</li>
                </ul>
              </div>
            </div>
            {/* Milestone marker */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-2xl border-4 border-white shadow-lg z-10">
              🚀
            </div>
            <div className="w-1/2"></div>
          </div>

          {/* Stage 2 - Right side */}
          <div className="relative mb-12 flex items-center">
            <div className="w-1/2"></div>
            {/* Milestone marker */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-2xl border-4 border-white shadow-lg z-10">
              📈
            </div>
            <div className="w-1/2 pl-12">
              <div className="bg-gradient-to-l from-purple-600 to-pink-600 rounded-2xl p-6 shadow-xl border-4 border-white/20">
                <h3 className="text-2xl font-comic text-white mb-4">📈 Stage 2: Growth</h3>
                <ul className="space-y-2 text-white/90 font-comic text-sm">
                  <li>📊 Staking & rewards</li>
                  <li>🤝 Partnerships</li>
                  <li>🎉 Community events</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Stage 3 - Left side */}
          <div className="relative mb-12 flex items-center">
            <div className="w-1/2 pr-12 text-right">
              <div className="bg-gradient-to-r from-pink-600 to-orange-500 rounded-2xl p-6 shadow-xl border-4 border-white/20">
                <h3 className="text-2xl font-comic text-white mb-4">🎯 Stage 3: Expansion</h3>
                <ul className="space-y-2 text-white/90 font-comic text-sm">
                  <li>🚀 CEX Listings</li>
                  <li>🗳️ Community DAO</li>
                  <li>❤️ Charity initiatives</li>
                </ul>
              </div>
            </div>
            {/* Milestone marker */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-2xl border-4 border-white shadow-lg z-10">
              🎯
            </div>
            <div className="w-1/2"></div>
          </div>

          {/* Final Destination */}
          <div className="relative flex items-center justify-center">
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-4 bg-gray-700 rounded-full"></div>
            <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-full p-8 shadow-2xl border-4 border-white animate-pulse">
              <div className="text-center">
                <div className="text-5xl mb-2">🌕</div>
                <div className="text-2xl font-comic text-white font-bold">MOON</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery: React.FC = () => {
  const galleryItems: GalleryItem[] = [
    { id: 1, image: '/PLACEHOLDER-gallery-1.jpg' },
    { id: 2, image: '/PLACEHOLDER-gallery-2.jpg' },
    { id: 3, image: '/PLACEHOLDER-gallery-3.jpg' },
    { id: 4, image: '/PLACEHOLDER-gallery-4.jpg' },
    { id: 5, image: '/PLACEHOLDER-gallery-5.jpg' },
    { id: 6, image: '/PLACEHOLDER-gallery-6.jpg' },
  ];

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-6xl text-center mb-16 font-extrabold text-black">
          GALLERY
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="aspect-square bg-cover bg-center rounded-lg overflow-hidden relative cursor-pointer transition-transform hover:scale-105"
              style={{ backgroundImage: `url('${item.image}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity hover:opacity-100"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features: React.FC = () => {
  const features: FeatureItem[] = [
    {
      id: 1,
      icon: '/PLACEHOLDER-feature-1.jpg',
      title: 'FEATURE 1',
      description: 'Description of your first feature or service.',
    },
    {
      id: 2,
      icon: '/PLACEHOLDER-feature-2.jpg',
      title: 'FEATURE 2',
      description: 'Description of your second feature or service.',
    },
    {
      id: 3,
      icon: '/PLACEHOLDER-feature-3.jpg',
      title: 'FEATURE 3',
      description: 'Description of your third feature or service.',
    },
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-6xl text-center mb-16 font-extrabold text-black">
          FEATURES
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mt-16">
          {features.map((feature) => (
            <div key={feature.id} className="text-center p-8">
              <div
                className="w-20 h-20 bg-cover bg-center rounded-full mx-auto mb-8"
                style={{ backgroundImage: `url('${feature.icon}')` }}
              />
              <h3 className="text-2xl mb-4 font-semibold">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-6xl text-center mb-16 font-extrabold text-black">
          CONTACT
        </h2>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl mb-8 text-gray-700">YOUR CONTACT INFORMATION</p>
          <p className="text-xl text-gray-700">Email: your.email@example.com</p>
          <p className="text-xl text-gray-700">Phone: (123) 456-7890</p>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 text-center">
      <div className="container mx-auto px-4">
        {/* Social Links */}
        <div className="flex justify-center gap-8 mb-8">
          <a 
            href="https://x.com/bluey_on_base" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center text-3xl hover:scale-125 transition-transform border-2 border-gray-600 hover:border-white"
          >
            𝕏
          </a>
          <a 
            href="https://t.me/Blueyonbase_2" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-3xl hover:scale-125 transition-transform border-2 border-blue-400 hover:border-white"
          >
            ✈️
          </a>
          <a 
            href="https://dexscreener.com/base/0x4a14c71ad42b821368ccce02a0685db0c4519987" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center text-3xl hover:scale-125 transition-transform border-2 border-green-400 hover:border-white"
          >
            📊
          </a>
          <a 
            href="https://www.dextools.io/app/base/pair-explorer/0x4a14c71ad42b821368ccce02a0685db0c4519987?t=1756909166259" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full flex items-center justify-center text-3xl hover:scale-125 transition-transform border-2 border-yellow-400 hover:border-white"
          >
            📈
          </a>
        </div>
        
        {/* Contract Address */}
        <div className="mb-8">
          <p className="text-gray-400 text-sm mb-2">Contract:</p>
          <div className="bg-gray-900/50 rounded-lg px-4 py-2 inline-block">
            <span className="text-gray-300 font-mono text-sm">0x1ceF2e5591AeB84a90711fFa5B80663CF7075F84</span>
          </div>
        </div>
        
        <div className="">
          <p>&copy; 2026 BLUEY. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  React.useEffect(() => {
    // Simple scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
      observer.observe(section);
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (this: HTMLElement, e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href')!);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Add scroll effect to navigation
    const handleScroll = () => {
      const nav = document.querySelector('nav');
      if (nav) {
        if (window.scrollY > 100) {
          nav.classList.add('bg-white/98');
          nav.classList.remove('bg-white/95');
        } else {
          nav.classList.add('bg-white/95');
          nav.classList.remove('bg-white/98');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-700 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Ticker />
      <About />
      <HowToBuy />
      <Roadmap />
      {/* <Gallery /> */}
      {/* <Features /> */}
      {/* <Contact /> */}
      <Footer />
    </div>
  );
};

export default App;