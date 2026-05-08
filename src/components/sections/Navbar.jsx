import { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';
import Button from '../ui/Button';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-stone-900/95 backdrop-blur-md border-b border-stone-800 py-4 shadow-sm'
          : 'bg-transparent py-6'
      } text-white`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
            <div className="w-3 h-3 bg-stone-900 rounded-sm" />
          </div>
          <span className="text-xl font-bold tracking-widest uppercase">ISODECO</span>
        </div>

        <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-stone-300">
          <a href="#categories" className="hover:text-white transition-colors">Produtos</a>
          <a href="#espacos" className="hover:text-white transition-colors">Compre por Espaço</a>
          <a href="#transformation" className="hover:text-white transition-colors">Inspiração</a>
          <a href="#professionals" className="hover:text-white transition-colors">Profissionais</a>
          <a href="#contactos" className="hover:text-white transition-colors">Contactos</a>
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <a href="#" className="text-sm font-medium text-stone-300 hover:text-white transition-colors">
            Para Empresas
          </a>
          <div className="w-px h-4 bg-stone-700"></div>
          <a href="#" className="text-stone-300 hover:text-white transition-colors">
            <ShoppingCart size={20} />
          </a>
          <Button variant="primary" className="py-2.5 px-5 text-sm ml-2">
            Pedir Orçamento
          </Button>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <a href="#" className="text-white">
            <ShoppingCart size={20} />
          </a>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menu">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-stone-900 border-b border-stone-800 p-6 flex flex-col gap-4 transition-all duration-300 transform origin-top ${
          mobileMenuOpen
            ? 'opacity-100 scale-y-100 pointer-events-auto'
            : 'opacity-0 scale-y-0 pointer-events-none'
        }`}
      >
        <a href="#categories" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Produtos</a>
        <a href="#espacos" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Compre por Espaço</a>
        <a href="#transformation" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Inspiração</a>
        <a href="#professionals" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Profissionais</a>
        <hr className="border-stone-800 my-2" />
        <a href="#" className="text-lg font-medium">Para Empresas</a>
        <Button variant="primary" className="w-full mt-2">Pedir Orçamento</Button>
      </div>
    </nav>
  );
};

export default Navbar;
