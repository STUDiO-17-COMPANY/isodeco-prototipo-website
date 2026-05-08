import FadeIn from '../ui/FadeIn';

const rooms = [
  { title: 'Sala de Estar', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80' },
  { title: 'Casa de Banho', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&q=80' },
  { title: 'Cozinha', img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=400&q=80' },
  { title: 'Quarto', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80' },
  { title: 'Comercial / Escritório', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80' },
];

const ShopByRoom = () => {
  return (
    <section id="espacos" className="py-20 bg-white border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2">Escolha por Divisão</h2>
          <p className="text-stone-500">Inspire-se e encontre os materiais ideais para o seu próximo projeto.</p>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {rooms.map((room, idx) => (
            <FadeIn key={idx} delay={idx * 100}>
              <div className="group cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden rounded-sm bg-stone-100 mb-3 relative">
                  <img
                    src={room.img}
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors" />
                </div>
                <h4 className="font-bold text-stone-900 text-center text-sm md:text-base group-hover:text-[#D17A51] transition-colors">
                  {room.title}
                </h4>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopByRoom;
