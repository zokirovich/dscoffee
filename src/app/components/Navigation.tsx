export function Navigation() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-light tracking-[0.15em] text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              D&S COFFEE
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-sm tracking-wider uppercase text-neutral-400 hover:text-[#c9a961] transition-colors duration-300 font-light"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('hot-coffee')}
              className="text-sm tracking-wider uppercase text-neutral-400 hover:text-[#c9a961] transition-colors duration-300 font-light"
            >
              Coffee
            </button>
            <button 
              onClick={() => scrollToSection('teas')}
              className="text-sm tracking-wider uppercase text-neutral-400 hover:text-[#c9a961] transition-colors duration-300 font-light"
            >
              Tea
            </button>
            <button 
              onClick={() => scrollToSection('cold-drinks')}
              className="text-sm tracking-wider uppercase text-neutral-400 hover:text-[#c9a961] transition-colors duration-300 font-light"
            >
              Cold Drinks
            </button>
            <button 
              onClick={() => scrollToSection('milkshakes')}
              className="text-sm tracking-wider uppercase text-neutral-400 hover:text-[#c9a961] transition-colors duration-300 font-light"
            >
              Milkshakes
            </button>
            <button 
              onClick={() => scrollToSection('lemonades')}
              className="text-sm tracking-wider uppercase text-neutral-400 hover:text-[#c9a961] transition-colors duration-300 font-light"
            >
              Lemonades
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}