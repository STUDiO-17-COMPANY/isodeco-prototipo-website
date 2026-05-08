import { ChevronRight } from 'lucide-react';
import Button from '../ui/Button';
import FadeIn from '../ui/FadeIn';

const categories = [
  { title: 'Painéis Ripados', img: 'https://res.cloudinary.com/dnxoz9alm/image/upload/v1778179103/akoestische-panelen-donker-gerookt-bruin_qyy34h.jpg' },
  { title: 'Revestimentos de Parede', img: 'https://res.cloudinary.com/dnxoz9alm/image/upload/v1778179164/4-1_pop1i8.jpg' },
  { title: 'Pavimentos SPC / Laminados', img: 'https://res.cloudinary.com/dnxoz9alm/image/upload/v1778179223/03-3_di4ekp.jpg' },
  { title: 'Azulejos Autocolantes', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80' },
  { title: 'Efeito Mármore PVC', img: 'https://res.cloudinary.com/dnxoz9alm/image/upload/v1778179264/Marmer-Plaat-Wit-Bianco-Carrara_itkdrp.jpg' },
  { title: 'Pedra Natural', img: 'https://res.cloudinary.com/dnxoz9alm/image/upload/v1778179164/4-1_pop1i8.jpg' },
  { title: 'Tijolo Decorativo 3D', img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80' },
  { title: 'Painéis de Madeira', img: 'https://res.cloudinary.com/dnxoz9alm/image/upload/v1778179223/03-3_di4ekp.jpg' },
];

const Categories = () => {
  return (
    <section id="categories" className="py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Catálogo de Produtos</h2>
            <p className="text-stone-600 max-w-lg text-lg">
              Descubra a nossa gama completa de soluções estéticas para pavimentos e paredes. Qualidade profissional à sua medida.
            </p>
          </FadeIn>
          <FadeIn delay={200}>
            <Button variant="outlineDark" className="hidden md:flex">
              Ver Todos os Produtos
            </Button>
          </FadeIn>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, idx) => (
            <FadeIn key={idx} delay={idx * 50}>
              <div className="group relative aspect-square overflow-hidden rounded-sm cursor-pointer bg-stone-200 shadow-sm hover:shadow-md transition-shadow">
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/30 to-transparent transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 p-4 md:p-6 w-full flex items-end justify-between">
                  <h3 className="text-base md:text-lg font-bold text-white leading-tight pr-4">{cat.title}</h3>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center text-white backdrop-blur-sm group-hover:bg-[#D17A51] transition-colors">
                    <ChevronRight size={16} />
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <div className="mt-8 md:hidden">
          <Button variant="outlineDark" className="w-full">
            Ver Todos os Produtos
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Categories;
