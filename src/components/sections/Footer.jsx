const productLinks = [
  'Painéis Ripados',
  'Revestimentos de Parede',
  'Pavimento SPC / Laminado',
  'Azulejos Autocolantes',
  'Acessórios de Instalação',
];

const platformLinks = [
  'Área Profissional B2B',
  'Seja Revendedor',
  'Simulador de Ambientes',
  'Catálogos e Fichas Técnicas',
];

const supportLinks = [
  'Contactos e Morada',
  'Envios e Devoluções',
  'Perguntas Frequentes (FAQ)',
  'Termos e Condições',
];

const Footer = () => {
  return (
    <footer className="bg-white border-t border-stone-200 pt-20 pb-10 text-sm text-stone-600">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-6 h-6 bg-stone-900 rounded-sm flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-sm" />
            </div>
            <span className="text-xl font-bold tracking-widest uppercase text-stone-900">ISODECO</span>
          </div>
          <p className="mb-4 leading-relaxed">
            Revestimentos e pavimentos práticos para a transformação real de interiores. Soluções completas para particulares e profissionais.
          </p>
          <p className="font-bold text-stone-900">Portugal</p>
        </div>

        <div>
          <h4 className="font-bold text-stone-900 uppercase tracking-widest mb-6">Produtos</h4>
          <ul className="space-y-3">
            {productLinks.map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-stone-900 transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-stone-900 uppercase tracking-widest mb-6">Plataforma</h4>
          <ul className="space-y-3">
            {platformLinks.map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-stone-900 transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-stone-900 uppercase tracking-widest mb-6">Apoio ao Cliente</h4>
          <ul className="space-y-3">
            {supportLinks.map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-stone-900 transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-stone-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} ISODECO Portugal. Todos os direitos reservados.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-stone-900 transition-colors font-medium">Instagram</a>
          <a href="#" className="hover:text-stone-900 transition-colors font-medium">Facebook</a>
          <a href="#" className="hover:text-stone-900 transition-colors font-medium">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
