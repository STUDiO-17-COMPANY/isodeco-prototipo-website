import { useRef } from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import FadeIn from '../ui/FadeIn';

const imgBefore = 'https://res.cloudinary.com/dnxoz9alm/image/upload/v1778178719/Moving_together_bp7qkc.jpg';
const imgAfter = 'https://res.cloudinary.com/dnxoz9alm/image/upload/v1778178720/ChatGPT_Image_7_05_2026_21_31_42_yix2mg.png';

const benefits = [
  'Aplicação direta sobre tijoleira ou estuque',
  'Instalação rápida com sistema click ou cola especializada',
  'Acabamento profissional, resistente e duradouro',
];

const BeforeAfterSlider = () => {
  const containerRef = useRef(null);
  const clipRef = useRef(null);
  const handleRef = useRef(null);

  const handleDrag = (clientX) => {
    if (!containerRef.current || !clipRef.current || !handleRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;

    clipRef.current.style.clipPath = `polygon(0 0, ${percent}% 0, ${percent}% 100%, 0 100%)`;
    handleRef.current.style.left = `${percent}%`;
  };

  const onMouseMove = (e) => handleDrag(e.clientX);
  const onTouchMove = (e) => handleDrag(e.touches[0].clientX);

  return (
    <section id="transformation" className="py-24 bg-stone-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <span className="text-[#D17A51] font-semibold tracking-wider uppercase text-sm mb-4 block">
            A Diferença ISODECO
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Grande impacto visual. <br />
            <span className="text-stone-400 font-light">Sem uma obra complexa.</span>
          </h2>
          <p className="text-stone-300 text-lg mb-8 leading-relaxed">
            Renove espaços sem o transtorno do pó e entulho. Os nossos painéis de parede, efeito mármore e pavimentos aplicam-se facilmente sobre as superfícies existentes, perfeitos para renovar uma parede de TV, atualizar uma casa de banho ou modernizar uma sala em horas.
          </p>

          <ul className="space-y-4 mb-10">
            {benefits.map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-stone-200">
                <CheckCircle2 size={20} className="text-[#D17A51] flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn
          direction="left"
          className="relative h-[400px] md:h-[600px] w-full rounded-sm overflow-hidden select-none cursor-ew-resize group border border-stone-800 bg-stone-800"
        >
          <div
            ref={containerRef}
            className="absolute inset-0 w-full h-full touch-pan-y"
            onMouseMove={onMouseMove}
            onTouchMove={onTouchMove}
          >
            <img src={imgBefore} alt="Antes da renovação" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
            <div className="absolute top-4 right-4 bg-stone-900/80 backdrop-blur-sm px-3 py-1 rounded-sm text-xs font-bold tracking-wider text-white border border-stone-700">
              ANTES
            </div>

            <div
              ref={clipRef}
              className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
              style={{ clipPath: `polygon(0 0, 50% 0, 50% 100%, 0 100%)`, willChange: 'clip-path' }}
            >
              <img src={imgAfter} alt="Depois da renovação" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-sm text-xs font-bold tracking-wider text-stone-900 shadow-lg">
                DEPOIS
              </div>
            </div>

            <div
              ref={handleRef}
              className="absolute top-0 bottom-0 w-1 bg-white flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)] pointer-events-none"
              style={{ left: `50%`, transform: 'translateX(-50%)', willChange: 'left' }}
            >
              <div className="w-8 h-8 md:w-10 md:h-10 bg-[#D17A51] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform text-white border-2 border-white">
                <ChevronRight size={18} />
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default BeforeAfterSlider;
