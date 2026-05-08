const images = [
  { url: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=600&q=80', label: 'Parede TV c/ Efeito Pedra' },
  { url: 'https://images.unsplash.com/photo-1598928302061-0027f31cfaec?auto=format&fit=crop&w=600&q=80', label: 'Painel Ripado Carvalho' },
  { url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80', label: 'Casa de Banho Renovada' },
  { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80', label: 'Pavimento SPC Sala' },
];

const InspirationGallery = () => {
  return (
    <section className="py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Projetos & Inspiração</h2>
          <p className="text-stone-600">
            Espaços reais transformados com produtos ISODECO. Siga-nos no Instagram{' '}
            <a href="#" className="font-bold text-stone-900 hover:text-[#D17A51] transition-colors">
              @isodeco.pt
            </a>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="aspect-square bg-stone-200 overflow-hidden group cursor-pointer relative rounded-sm shadow-sm"
            >
              <img
                src={img.url}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-stone-900/60 transition-colors duration-300 flex items-center justify-center p-4">
                <span className="text-white text-center text-sm font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0 transform">
                  {img.label}
                  <span className="block mt-2 text-[10px] font-normal underline underline-offset-4">Ver Produto</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InspirationGallery;
