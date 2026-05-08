import Button from '../ui/Button';

const CTASection = () => {
  return (
    <section className="py-32 bg-stone-900 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2850&q=80')] opacity-10 object-cover pointer-events-none mix-blend-luminosity" />
      <div className="absolute inset-0 bg-stone-900/50 pointer-events-none" />
      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Pronto para renovar o seu espaço?</h2>
        <p className="text-lg md:text-xl text-stone-300 mb-12">
          Explore os nossos materiais online ou crie a sua conta profissional para aceder a condições de revenda exclusivas.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" className="py-4 px-8 text-[#D17A51] font-bold hover:bg-stone-100">
            Explorar Produtos
          </Button>
          <Button variant="outline" className="py-4 px-8">
            Criar Conta Profissional
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
