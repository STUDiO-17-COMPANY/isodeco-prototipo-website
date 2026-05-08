import { ShieldCheck, Wrench, Users, Package } from 'lucide-react';

const items = [
  { icon: ShieldCheck, title: 'Especialistas em Revestimentos', desc: 'Know-how técnico em pavimentos e paredes.' },
  { icon: Wrench, title: 'Apoio na Escolha', desc: 'Aconselhamento para encontrar o material ideal.' },
  { icon: Users, title: 'Soluções DIY & Pro', desc: 'Materiais fáceis de aplicar ou para instaladores.' },
  { icon: Package, title: 'Compra Online Segura', desc: 'Pagamentos seguros e entregas de confiança.' },
];

const TrustSection = () => {
  return (
    <section className="py-16 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {items.map((item, idx) => (
          <div key={idx} className="text-center flex flex-col items-center">
            <div className="w-14 h-14 bg-stone-100 rounded-full flex items-center justify-center text-stone-800 mb-4 border border-stone-200">
              <item.icon size={28} strokeWidth={1.5} />
            </div>
            <h4 className="font-bold text-stone-900 mb-2 text-sm md:text-base">{item.title}</h4>
            <p className="text-xs md:text-sm text-stone-500 max-w-[200px] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustSection;
