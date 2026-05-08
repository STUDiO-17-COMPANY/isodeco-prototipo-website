import { ArrowRight, CheckCircle2, Package, Building } from 'lucide-react';
import Button from '../ui/Button';
import FadeIn from '../ui/FadeIn';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 bg-stone-900 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="https://res.cloudinary.com/dnxoz9alm/image/upload/v1778179601/ChatGPT_Image_7_05_2026_21_46_27_nzkc7h.png"
          alt="Sala renovada com painéis ISODECO"
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <FadeIn className="max-w-3xl">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="inline-flex items-center px-3 py-1 bg-stone-800/80 text-stone-200 text-xs font-semibold tracking-wider uppercase rounded-sm border border-stone-700 backdrop-blur-sm">
              <CheckCircle2 size={12} className="mr-2 text-[#D17A51]" /> Compre Online
            </span>
            <span className="inline-flex items-center px-3 py-1 bg-stone-800/80 text-stone-200 text-xs font-semibold tracking-wider uppercase rounded-sm border border-stone-700 backdrop-blur-sm">
              <Package size={12} className="mr-2 text-[#D17A51]" /> Amostras Disponíveis
            </span>
            <span className="inline-flex items-center px-3 py-1 bg-stone-800/80 text-stone-200 text-xs font-semibold tracking-wider uppercase rounded-sm border border-stone-700 backdrop-blur-sm">
              <Building size={12} className="mr-2 text-[#D17A51]" /> Apoio B2B
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-[4rem] font-bold text-white leading-[1.1] mb-6">
            Revestimentos e pavimentos para transformar qualquer divisão.
          </h1>
          <p className="text-lg md:text-xl text-stone-300 mb-10 max-w-2xl leading-relaxed font-light">
            Soluções práticas desenhadas para um impacto visual imediato. Desde painéis ripados a pavimentos SPC, simplificamos a renovação para clientes particulares e profissionais.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="primary" className="py-4 shadow-lg shadow-white/5">
              Explorar Produtos <ArrowRight size={18} className="ml-2" />
            </Button>
            <Button variant="outline" className="py-4">
              Pedir Orçamento
            </Button>
          </div>

          <div className="mt-16 pt-8 pb-8 border-t border-stone-800 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-white font-bold text-base md:text-lg mb-1">Compra online e apoio à medida</p>
              <p className="text-stone-400 text-sm">Compre facilmente ou fale com os nossos especialistas.</p>
            </div>
            <div>
              <p className="text-white font-bold text-base md:text-lg mb-1">Para casa e profissionais</p>
              <p className="text-stone-400 text-sm">Preços de revenda, fichas técnicas e condições B2B.</p>
            </div>
            <div>
              <p className="text-white font-bold text-base md:text-lg mb-1">Renovação rápida</p>
              <p className="text-stone-400 text-sm">Materiais concebidos para instalações limpas e rápidas.</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Hero;
