import { Camera } from 'lucide-react';
import Button from '../ui/Button';
import FadeIn from '../ui/FadeIn';

const steps = [
  { title: 'Faça upload da foto', desc: 'Tire uma fotografia ao seu quarto, sala ou casa de banho.' },
  { title: 'Adicione as medidas', desc: 'Insira a largura e altura aproximada da parede/chão.' },
  { title: 'Pré-visualize e orçamente', desc: 'Veja o material aplicado e obtenha a estimativa de quantidade necessária.' },
];

const AIFeature = () => {
  return (
    <section className="py-24 bg-stone-100 border-y border-stone-200 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-stone-200 rounded-sm text-xs font-bold tracking-widest uppercase text-stone-600 mb-6 shadow-sm">
            <Camera size={14} className="text-[#D17A51]" /> Ferramenta Prática
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">Veja o material no seu espaço.</h2>
          <p className="text-stone-600 text-lg mb-8 leading-relaxed">
            Uma ferramenta de venda inteligente para o ajudar a decidir. Faça upload de uma fotografia da sua divisão, aplique os nossos revestimentos ou pavimentos e veja como fica antes de comprar.
          </p>

          <div className="space-y-6">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-white border border-stone-300 flex items-center justify-center font-bold text-stone-900 shadow-sm flex-shrink-0">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">{step.title}</h4>
                  <p className="text-stone-600 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Button variant="primaryDark">Experimentar Agora</Button>
          </div>
        </FadeIn>

        <FadeIn direction="left" className="relative flex justify-center">
          <div className="relative w-[300px] h-[600px] bg-stone-900 rounded-[2rem] border-[8px] border-stone-800 shadow-2xl overflow-hidden flex flex-col">
            <img
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"
              alt="Antes"
              className="w-full h-[50%] object-cover pointer-events-none"
            />
            <div className="absolute top-[50%] w-full h-1 bg-[#D17A51] shadow-[0_0_15px_rgba(209,122,81,0.8)] z-20" />
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
              alt="Depois"
              className="w-full h-[50%] object-cover pointer-events-none"
            />

            <div className="absolute bottom-0 w-full bg-white p-4 rounded-t-xl z-10 shadow-[0_-10px_20px_rgba(0,0,0,0.1)]">
              <div className="text-xs font-bold text-stone-500 mb-1 uppercase tracking-wider">Preview</div>
              <div className="font-bold text-stone-900 mb-3 text-lg">Ripado Carvalho Natural</div>
              <div className="flex justify-between items-center bg-stone-50 p-3 rounded-sm border border-stone-200">
                <div>
                  <div className="text-xs text-stone-500 font-medium">
                    Estimativa: <span className="font-bold text-stone-900">8.5 m²</span>
                  </div>
                  <div className="text-[10px] text-stone-400">Aprox. 14 painéis</div>
                </div>
                <button className="bg-stone-900 text-white text-xs px-4 py-2 font-bold rounded-sm uppercase tracking-wider hover:bg-stone-800 transition-colors">
                  Adicionar
                </button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default AIFeature;
