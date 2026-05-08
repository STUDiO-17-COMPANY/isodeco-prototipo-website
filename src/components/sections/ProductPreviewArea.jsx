import {
  CheckCircle2,
  Building,
  Ruler,
  Package,
  Truck,
  ShoppingCart,
  Calculator,
  FileText,
} from 'lucide-react';
import Button from '../ui/Button';
import FadeIn from '../ui/FadeIn';

const ProductPreviewArea = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-stone-900 mb-2">Compre com Confiança</h2>
          <p className="text-stone-500">Experiência de e-commerce otimizada e transparente.</p>
        </FadeIn>

        <div className="bg-white border border-stone-200 rounded-sm shadow-sm overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-6 md:p-10 bg-[#FAFAFA] flex flex-col justify-center items-center border-r border-stone-200">
            <img
              src="https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=600&q=80"
              alt="Detalhe do Produto"
              className="w-full max-w-sm rounded-sm shadow-md mb-6"
            />
            <div className="flex gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-14 h-14 md:w-16 md:h-16 bg-white border ${
                    i === 1 ? 'border-[#D17A51]' : 'border-stone-200'
                  } rounded-sm opacity-${i === 1 ? '100' : '60'} cursor-pointer hover:border-[#D17A51] transition-colors`}
                />
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 p-6 md:p-10 flex flex-col justify-center">
            <div className="flex justify-between items-start mb-2">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Painéis Ripados Acústicos
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider flex items-center gap-1">
                <CheckCircle2 size={12} /> Em Stock
              </span>
            </div>

            <h3 className="text-3xl font-bold text-stone-900 mb-2">Painel Ripado Carvalho Natural</h3>
            <div className="flex items-baseline gap-3 mb-4">
              <p className="text-3xl font-bold text-stone-900">
                €34.90 <span className="text-base font-normal text-stone-500">/ unidade</span>
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-100 p-3 rounded-sm mb-6 flex items-start gap-3">
              <Building size={18} className="text-blue-700 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-blue-900 font-medium">
                Tem conta profissional?{' '}
                <a href="#" className="underline font-bold hover:text-blue-700">
                  Entre aqui
                </a>{' '}
                para ver as suas condições exclusivas B2B.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="border border-stone-200 p-3 rounded-sm bg-white">
                <div className="flex items-center gap-2 text-stone-500 mb-1">
                  <Ruler size={14} /> <span className="text-xs uppercase">Dimensões</span>
                </div>
                <div className="font-semibold text-stone-900 text-sm md:text-base">2400 x 600 x 21 mm</div>
              </div>
              <div className="border border-stone-200 p-3 rounded-sm bg-white">
                <div className="flex items-center gap-2 text-stone-500 mb-1">
                  <Package size={14} /> <span className="text-xs uppercase">Cobertura</span>
                </div>
                <div className="font-semibold text-stone-900 text-sm md:text-base">1.44 m² / painel</div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-stone-600 mb-6 font-medium">
              <Truck size={16} className="text-stone-400" /> Envio rápido (24/48h) ou levantamento em armazém.
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="sm:w-1/4">
                <div className="border border-stone-300 rounded-sm px-4 py-3 md:py-4 flex justify-between items-center bg-white h-full">
                  <button className="text-stone-400 hover:text-stone-900 transition-colors">-</button>
                  <span className="font-bold text-stone-900">1</span>
                  <button className="text-stone-400 hover:text-stone-900 transition-colors">+</button>
                </div>
              </div>
              <div className="sm:w-3/4 flex gap-2">
                <Button variant="primaryDark" className="flex-1 py-4 flex items-center justify-center">
                  <ShoppingCart size={18} className="mr-2" /> Comprar
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-stone-200 pt-6">
              <button className="flex items-center justify-center gap-2 text-sm font-bold text-[#D17A51] hover:text-[#b8643f] transition-colors p-2 border border-[#D17A51]/30 bg-[#D17A51]/5 rounded-sm">
                Pedir Amostra
              </button>
              <button className="flex items-center justify-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900 p-2 transition-colors">
                <Calculator size={16} /> Calculadora de Material
              </button>
              <button className="flex items-center justify-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900 p-2 transition-colors">
                <FileText size={16} /> Ficha Técnica
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductPreviewArea;
