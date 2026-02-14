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
  const navItems: NavItem[] = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#how-to-buy', label: 'How to Buy' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 py-4 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-black">YOUR LOGO</div>
          <ul className="hidden md:flex gap-8 list-none">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-gray-700 font-medium no-underline transition-colors hover:text-red-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('Copilot_20260211_141449.png')" }}
    >
      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-black/40 z-10"></div>

      {/* Main content */}
      <div className="relative z-20 text-center p-8 max-w-6xl mx-auto">
        {/* Title */}
        <div className="relative mb-16">
          <h1 className="text-6xl md:text-9xl font-comic text-white animate-in leading-none bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text blue-beams">
            BlueyOnBase
          </h1>
        </div>

        {/* Action buttons - left and right */}
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center mb-16">
          <button className="bg-purple-600 text-white px-10 py-4 text-2xl font-comic rounded-lg hover:bg-purple-700 transition-colors transform hover:scale-105 transition-transform shadow-lg border-2 border-purple-400">
            BUY NOW
          </button>
          <button className="bg-pink-600 text-white px-10 py-4 text-2xl font-comic rounded-lg hover:bg-pink-700 transition-colors transform hover:scale-105 transition-transform shadow-lg border-2 border-pink-400">
            LEARN MORE
          </button>
        </div>

        {/* Stats/Features bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-700/80 to-blue-800/80 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border-2 border-purple-600/60">
            <div className="text-3xl mb-2">🔥</div>
            <div className="text-xl font-comic">100+ Sold</div>
          </div>
          <div className="bg-gradient-to-br from-purple-600/80 to-pink-700/80 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border-2 border-pink-600/60">
            <div className="text-3xl mb-2">⏰</div>
            <div className="text-xl font-comic">Limited Time</div>
          </div>
          <div className="bg-gradient-to-br from-blue-700/80 to-purple-800/80 text-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border-2 border-blue-600/60">
            <div className="text-3xl mb-2">💰</div>
            <div className="text-xl font-comic">Great Price</div>
          </div>
        </div>
      </div>

      {/* Scrolling indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white text-xl animate-in z-30">
          <div className="flex flex-col items-center">
            <span className="text-lg font-comic mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">SCROLL DOWN</span>
            <div className="text-3xl bg-gradient-to-b from-yellow-400 to-orange-400 bg-clip-text text-transparent">⬇️</div>
          </div>
        </div>
    </section>
  );
};

const About: React.FC = () => {
  return (
    <section 
      id="about" 
      className="min-h-screen flex items-center justify-center relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('public/ChatGPT Image Feb 14, 2026, 11_30_42 AM.png')" }}
    >
      <div className="absolute inset-0  z-10"></div>
      <div className="relative z-20 text-center p-16 max-w-6xl mx-auto">
        {/* <h2 className="text-4xl md:text-6xl text-center mb-16 font-comic text-black">
          ABOUT
        </h2> */}
        <div className="max-w-4xl mx-auto">
          {/* <p className="text-2xl md:text-3xl leading-relaxed mb-8 text-black font-comic">
            YOUR INTRODUCTORY TEXT GOES HERE. This is where you can tell your story, share your vision, and connect with your audience.
          </p>
          <p className="text-2xl md:text-3xl leading-relaxed text-black font-comic">
            ADD MORE CONTENT HERE about your work, inspiration, or whatever you want to communicate.
          </p> */}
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
      instruction: 'Mobile Users: Download the Trust wallet for free. Desktop Users: Download the Trust browser extension',
      bgColor: 'bg-gradient-to-br from-blue-400 to-blue-600',
    },
    {
      id: 2,
      title: 'STEP 2',
      instruction: 'Fund your wallet with ETH on the Base Network, you can buy ETH from an exchange or cross chain swap and send it to your wallet.',
      bgColor: 'bg-gradient-to-br from-purple-400 to-purple-600',
    },
    {
      id: 3,
      title: 'STEP 3',
      instruction: 'Go to Pancakeswap or Uniswap and swap your ETH for $BLUEY',
      bgColor: 'bg-gradient-to-br from-green-400 to-green-600',
    },
  ];

  return (
    <section 
      id="how-to-buy" 
      className="w-full py-16 lg:py-24 relative bg-cover bg-center"
      style={{ backgroundImage: "url('Copilot_20260212_143431.png')" }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="relative z-10 container mx-auto px-4">
        <h2 className="text-5xl md:text-7xl text-center mb-16 font-comic text-black bg-white/80 inline-block px-8 py-4 rounded-2xl mx-auto block w-fit">
          HOW TO BUY
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {buySteps.map((step) => (
            <div
              key={step.id}
              className={`${step.bgColor} rounded-2xl p-8 shadow-xl transform transition-transform hover:scale-105 text-white`}
            >
              <h3 className="text-3xl md:text-4xl font-comic text-white text-center mb-6 drop-shadow-lg">
                {step.title}
              </h3>
              <p className="text-lg md:text-xl font-comic text-white text-center leading-relaxed font-bold">
                {step.instruction}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery: React.FC = () => {
  const galleryItems: GalleryItem[] = [
    { id: 1, image: '/Copilot_20260212_112248.png' },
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
  const socialLinks: SocialLink[] = [
    { id: 1, name: 'Facebook', image: '/PLACEHOLDER-social-facebook.jpg' },
    { id: 2, name: 'Instagram', image: '/PLACEHOLDER-social-instagram.jpg' },
    { id: 3, name: 'Twitter', image: '/PLACEHOLDER-social-twitter.jpg' },
  ];

  return (
    <footer className="bg-black text-white py-16 text-center">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <p>&copy; 2024 YOUR NAME. All rights reserved.</p>
        </div>
        <div className="flex justify-center gap-8 mt-8">
          {socialLinks.map((link) => (
            <div
              key={link.id}
              className="w-10 h-10 bg-contain bg-no-repeat bg-center rounded-full transition-transform hover:scale-110"
              style={{ backgroundImage: `url('${link.image}')` }}
            />
          ))}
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
      anchor.addEventListener('click', function (e) {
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
      <About />
      <HowToBuy />
      <Gallery />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;