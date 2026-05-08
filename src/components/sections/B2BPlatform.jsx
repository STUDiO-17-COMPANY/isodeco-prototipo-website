import { Users, Building, CheckCircle2 } from 'lucide-react';
import Button from '../ui/Button';
import FadeIn from '../ui/FadeIn';

const b2cFeatures = [
  'Explorar catálogo e inspiração',
  'Encomendar amostras',
  'Comprar online com entrega nacional',
  'Pedir orçamentos à medida',
];

const b2bFeatures = [
  'Acesso a tabelas de preços B2B e descontos',
  'Documentação técnica (Fichas e Manuais)',
  'Encomendas em grande volume com facilidade',
  'Apoio especializado de gestor de conta',
];

const B2BPlatform = () => {
  return (
    <section id="professionals" className="py-24 bg-[#FAFAFA] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Uma plataforma. Experiências adaptadas.
            </h2>
            <p className="text-stone-600 text-lg">
              Na ISODECO, compre o seu material diretamente para casa ou utilize o nosso portal se for um profissional do setor da construção, decoração ou revenda.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <FadeIn>
            <div className="bg-white border border-stone-200 p-8 md:p-10 rounded-sm h-full flex flex-col shadow-sm">
              <Users size={32} className="text-stone-900 mb-6" />
              <h3 className="text-2xl font-bold text-stone-900 mb-4">Para Particulares</h3>
              <p className="text-stone-600 mb-8 flex-grow">
                Encontre o material certo para renovar a sua casa sem complicações. Inspire-se, faça contas e encomende com entrega à porta.
              </p>
              <ul className="space-y-3 mb-8">
                {b2cFeatures.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-medium text-stone-700">
                    <CheckCircle2 size={16} className="text-[#D17A51] flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outlineDark" className="w-full">
                Explorar Loja Online
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="bg-stone-900 border border-stone-800 p-8 md:p-10 rounded-sm h-full flex flex-col shadow-md">
              <Building size={32} className="text-stone-200 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Para Profissionais & Revenda</h3>
              <p className="text-stone-400 mb-8 flex-grow">
                Dedicado a arquitetos, empreiteiros e revendedores. Aceda a vantagens exclusivas e suporte técnico num portal desenhado para o seu negócio.
              </p>
              <ul className="space-y-3 mb-8">
                {b2bFeatures.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-medium text-stone-300">
                    <CheckCircle2 size={16} className="text-[#D17A51] flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="primary" className="w-full">
                Criar Conta Profissional
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default B2BPlatform;
