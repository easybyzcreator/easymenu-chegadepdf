
import React, { useState } from 'react';
import { 
  CheckCircle2, 
  MessageSquareX, 
  Clock, 
  ChefHat, 
  Zap, 
  ArrowRight,
  AlertCircle,
  FileText,
  PackageCheck,
  Calculator,
  Receipt,
  RefreshCw,
  Tag,
  Users,
  Repeat,
  ShieldCheck,
  TrendingUp,
  Image as ImageIcon,
  Layout,
  Settings,
  Globe,
  Database,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  CircleHelp,
  MonitorPlay
} from 'lucide-react';

// Brand Constants
const LOGO_URL = "https://i.ibb.co/84fBL30r/patitour-43.png";
const APP_ICON_URL = "https://i.ibb.co/bMwMksm0/patitour-72.png";
const FOUNDER_IMAGE = "https://i.ibb.co/n8QvpdYM/1767980597255.png";
const SIGNATURE_IMAGE = "https://i.ibb.co/6JLcfhQS/patitour-56.png";
const SOLUTION_CARD_ICON = "https://i.ibb.co/xtWWNNrL/patitour-81.png";

// WhatsApp Constants
const PHONE_NUMBER = "5519997474575";
const WA_BASE = `https://wa.me/${PHONE_NUMBER}?text=`;

const MSGS = {
  especialista: encodeURIComponent("Oi, Pati! Gostaria de tirar algumas dúvidas sobre o Easy Menu antes de fechar. Você pode me explicar melhor como funciona a personalização do meu link e o painel administrativo?"),
  transformar: encodeURIComponent("Oi, Pati! Quero meu sistema de vendas. Já decidi que quero profissionalizar meu negócio! Para você gerar meu contrato, qual plano você me recomenda?\nMeus dados são: Nome: [Preencher] Empresa: [Preencher] Preferência: [Mensal / Anual]"),
  mensal: encodeURIComponent("Oi, Pati! Quero assinar o Plano Mensal do Easy Menu. Já sei que cada sistema é personalizado, então aqui estão meus dados para você gerar o link do meu contrato: Nome Completo: Nome Fantasia da Empresa:"),
  anual: encodeURIComponent("Oi, Pati! Quero aproveitar a oferta do Plano Anual com o setup de cortesia. Pode gerar o link do meu contrato personalizado? Seguem os dados: Nome Completo: Nome Fantasia da Empresa:"),
  agendar: encodeURIComponent("Oi, Pati! Vi o Easy Menu e gostaria de agendar uma demonstração ao vivo para ver como o sistema funciona na prática para o meu negócio.")
};

const FAQ_DATA = [
  {
    question: "Quanto tempo demora para ficar pronto?",
    answer: "Nosso prazo em contrato é de até 15 dias úteis, mas prezamos pela agilidade e geralmente entregamos antes disso, dependendo do envio do seu material."
  },
  {
    question: "Consigo alterar fotos e preços ou pausar itens que acabaram?",
    answer: "Sim! Você tem total autonomia para atualizar preços, trocar fotos e ativar/desativar em tempo real, garantindo que seu cliente veja apenas o que você tem disponível no dia."
  },
  {
    question: "Como funciona o pagamento?",
    answer: "O início do desenvolvimento acontece após o pagamento do Setup + Mensalidade (ou valor integral à vista) e o envio dos materiais (fotos e textos)."
  },
  {
    question: "Qual é a duração do contrato e como funciona a renovação?",
    answer: "Nossos planos têm uma vigência de 12 meses. Após esse período, a renovação é feita de forma automática, garantindo que seu sistema e seu link profissional continuem ativos e disponíveis para seus clientes sem interrupções. A renovação automática garante que seu cardápio digital nunca fique fora do ar, mantendo seu atendimento sempre ativo para não perder nenhuma venda."
  },
  {
    question: "Posso ver como funciona antes de contratar?",
    answer: "Com certeza! Você pode agendar uma breve demonstração de 15 min comigo para ver um sistema em modo teste e tirar todas as suas dúvidas."
  },
  {
    question: "O que eu preciso enviar para vocês?",
    answer: "Após nossa reunião de alinhamento, você nos envia as fotos dos seus produtos/serviços, as descrições e os dados que deseja coletar dos seus clientes. Nós cuidamos de toda a montagem estratégica."
  }
];

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0A1E29]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#hero" className="hover:opacity-80 transition-opacity flex items-center">
            <span className="text-2xl font-bold tracking-tight">
              <span className="text-white">EASY</span>
              <span className="gradient-text ml-2">MENU</span>
            </span>
          </a>
          
          <div className="flex items-center gap-4 sm:gap-10">
            <div className="hidden md:flex items-center gap-10">
              <a href="#solucoes" className="text-white hover:text-brand-green transition-colors font-medium">Soluções</a>
              <a href="#sobre" className="text-white hover:text-brand-green transition-colors font-medium">Sobre Nós</a>
            </div>
            
            <a 
              href={`${WA_BASE}${MSGS.especialista}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:block px-6 py-2.5 bg-brand-gradient text-[#0A1E29] font-bold rounded-full cta-button text-sm transition-all"
            >
              Falar com Especialista
            </a>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={toggleMenu}
              className="md:hidden p-2 text-white hover:text-brand-green transition-colors"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <div className={`md:hidden absolute top-20 left-0 w-full bg-[#0A1E29] border-b border-white/10 transition-all duration-300 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-4 py-6 flex flex-col gap-4">
            <a 
              href="#solucoes" 
              onClick={() => setIsMenuOpen(false)}
              className="text-white text-lg font-medium py-2 border-b border-white/5"
            >
              Soluções
            </a>
            <a 
              href="#sobre" 
              onClick={() => setIsMenuOpen(false)}
              className="text-white text-lg font-medium py-2 border-b border-white/5"
            >
              Sobre Nós
            </a>
            <a 
              href={`${WA_BASE}${MSGS.especialista}`}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden block w-full text-center py-3 bg-brand-gradient text-[#0A1E29] font-bold rounded-xl mt-2"
            >
              Falar com Especialista
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-52 pb-40 md:pt-64 md:pb-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-green/10 rounded-full blur-[120px] -z-10 opacity-50"></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-extrabold mb-10 leading-[1.1] tracking-tight">
            Transforme seu cardápio <br />
            em um sistema de vendas <br />
            <span className="gradient-text">automático!</span>
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
            Chega de enviar PDF, responder preço por preço e conferir pedido no WhatsApp. 
            Com o <span className="text-brand-green font-semibold">Easy Menu</span>, seu cliente escolhe, paga e envia o pedido em poucos cliques.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href={`${WA_BASE}${MSGS.transformar}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-5 bg-brand-green text-[#0A1E29] font-black text-xl rounded-2xl cta-button flex items-center justify-center gap-3 transition-all"
            >
              Quero transformar meu cardápio <ArrowRight size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* NEW WHITE BACKGROUND SECTION */}
      <section className="py-24 bg-white text-[#0A1E29] relative z-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-black leading-tight">
              Seu cardápio digital, <br />
              <span className="gradient-text">tão impecável quanto seus pratos.</span>
            </h2>
            <div className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed">
              <p>
                Chega de cardápios em PDF difíceis de ler ou links genéricos que não valorizam sua culinária. O <strong className="text-[#0A1E29]">Easy Menu</strong> é uma solução gastronômica sob medida. Através de uma reunião estratégica online, nós entendemos a fundo o funcionamento do seu negócio e a sua logística de atendimento para entregar o sistema 100% pronto para usar.
              </p>
              <p>
                Nós cuidamos de tudo: organizamos seu menu, categorias e fotos para criar uma vitrine irresistível. O resultado? Seu cliente faz pedidos de forma intuitiva, enquanto você profissionaliza sua operação e elimina erros, sem precisar entender de tecnologia.
              </p>
            </div>
            <div className="pt-4 flex justify-center">
              <a 
                href={`${WA_BASE}${MSGS.agendar}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-5 bg-[#0A1E29] text-white font-bold text-lg md:text-xl rounded-2xl hover:bg-brand-blue hover:text-[#0A1E29] transition-all shadow-xl group"
              >
                <MonitorPlay size={24} className="group-hover:scale-110 transition-transform" />
                Agendar demonstração ao vivo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Detail Section */}
      <section id="solucoes" className="py-24 relative overflow-hidden bg-brand-dark/50 border-y border-white/5 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
              Seu Cardápio Digital: <span className="text-brand-green">Profissional, Rápido e Sem Taxas!</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Transformamos seu menu em uma plataforma de vendas completa. Você ganha agilidade e seu cliente ganha a facilidade de pedir em segundos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <Layout className="text-brand-green" size={32} />,
                title: "Estrutura Pronta",
                desc: "Nós configuramos o layout profissional baseado no seu PDF. Você só precisa cadastrar seus produtos e começar a vender."
              },
              {
                icon: <Settings className="text-brand-blue" size={32} />,
                title: "Autonomia Total",
                desc: "Painel exclusivo para você alterar preços, fotos e ativar ou desativar itens do dia instantaneamente."
              },
              {
                icon: <Globe className="text-brand-green" size={32} />,
                title: "Link Exclusivo",
                desc: "Tenha seu próprio endereço personalizado (ex: seunegocio.vercel.app) com hospedagem estável e de alta velocidade."
              },
              {
                icon: <Database className="text-brand-blue" size={32} />,
                title: "Gestão na Mão",
                desc: "Todos os pedidos e dados dos clientes ficam organizados e salvos dentro do sistema para sua gestão completa."
              },
              {
                icon: <MessageCircle className="text-brand-green" size={32} />,
                title: "Conferência via WhatsApp",
                desc: "Receba uma cópia detalhada de cada pedido no seu WhatsApp para conferir o comprovante e iniciar a produção imediatamente."
              },
              {
                icon: <Zap className="text-brand-blue" size={32} />,
                title: "Pagamento Direto",
                desc: "Você configura seus dados de Pix. O dinheiro cai direto na sua conta, sem intermediários e zero taxas de venda."
              }
            ].map((feature, i) => (
              <div key={i} className="glass-card p-8 rounded-3xl border-white/10 hover:border-brand-green/30 transition-all">
                <div className="mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-2xl md:text-3xl font-bold gradient-text italic">
              O controle é seu. O sucesso é do seu negócio.
            </p>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section id="problema" className="py-24 bg-black/20 relative overflow-hidden scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">O Caos do Processo Atual</h2>
            <p className="text-gray-400 text-lg">Se você vende comida por encomenda, já passou por este ciclo cansativo:</p>
          </div>

          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-red-500/50 before:via-orange-500/50 before:to-red-500/50">
            {[
              { icon: <MessageSquareX className="text-red-400" />, text: "Cliente pede o cardápio no seu WhatsApp" },
              { icon: <FileText className="text-orange-400" />, text: "Você envia um PDF pesado ou várias fotos soltas" },
              { icon: <AlertCircle className="text-yellow-400" />, text: "Ele pergunta preço, quantidade e o valor total" },
              { icon: <Calculator className="text-blue-400" />, text: "Você precisa calcular tudo manualmente para o cliente" },
              { icon: <Receipt className="text-brand-green" />, text: "Confere pagamento, comprovante e anota o pedido" },
              { icon: <RefreshCw className="text-red-500 animate-spin-slow" />, text: "E você repete esse processo exaustivo todos os dias" },
            ].map((step, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-[#0A1E29] shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-20">
                  {step.icon}
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-2xl">
                  <p className="text-gray-200 text-lg font-medium">{step.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center glass-card p-8 rounded-3xl border-red-500/20">
            <p className="text-xl md:text-2xl text-red-400 font-semibold leading-relaxed">
              Isso consome seu tempo, gera erros e faz seu negócio parecer menos profissional do que ele realmente é.
            </p>
          </div>
        </div>
      </section>

      {/* THE SOLUTION: EASY MENU SECTION */}
      <section className="py-24 relative overflow-hidden scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Left Content */}
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
                A Solução: <span className="gradient-text">Easy Menu</span>
              </h2>
              <div className="space-y-6 text-lg text-gray-300">
                <p>
                  O Easy Menu transforma seu cardápio em um <strong className="text-white">sistema digital automatizado</strong>.
                </p>
                <p>
                  Seu cliente acessa um link, visualiza os produtos, escolhe quantidades, vê o valor final automaticamente e realiza o pagamento — tudo em um só lugar.
                </p>
                
                <div className="h-px w-full bg-white/5 my-8"></div>
                
                <div className="flex items-start gap-4 text-brand-blue">
                  <Zap size={28} className="shrink-0 mt-1" />
                  <p className="text-xl md:text-2xl font-bold leading-snug">
                    Você apenas recebe o pedido organizado e o comprovante.
                  </p>
                </div>

                <div className="h-px w-full bg-white/5 my-8"></div>

                <p className="text-2xl md:text-3xl font-extrabold text-white">
                  Simples. Profissional. E eficiente.
                </p>
              </div>
            </div>

            {/* Right Card */}
            <div className="lg:w-1/2 w-full">
              <div className="glass-card p-8 md:p-12 rounded-[40px] border-white/10 relative overflow-hidden flex flex-col items-center md:items-start text-center md:text-left">
                {/* Icon Position: Centered on mobile, top-right on desktop */}
                <div className="md:absolute md:top-8 md:right-8 mb-8 md:mb-0">
                  <img 
                    src={SOLUTION_CARD_ICON} 
                    alt="Easy Menu Icon" 
                    className="w-16 h-16 md:w-20 md:h-20 object-contain bg-brand-dark/40 p-3 rounded-2xl md:rounded-3xl border border-white/5"
                  />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-brand-green mb-10 w-full">
                  O que seu cliente pode fazer:
                </h3>
                
                <ul className="space-y-6 w-full">
                  {[
                    "Visualizar seu menu de forma clara e organizada",
                    "Ver fotos reais dos produtos",
                    "Escolher quantidades facilmente",
                    "Ver o valor total em tempo real",
                    "Fazer o pagamento antecipado",
                    "Enviar o pedido e comprovante sem burocracia"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-4 text-gray-200 text-lg text-left">
                      <CheckCircle2 size={24} className="text-brand-green shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-brand-green/5">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center leading-tight">Principais benefícios para o seu negócio</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-3xl hover:border-brand-green/50 transition-all hover:-translate-y-1">
              <MessageSquareX size={40} className="text-brand-green mb-6" />
              <h3 className="text-xl font-bold mb-3">Menos WhatsApp, mais organização</h3>
              <p className="text-gray-400">Envie apenas o link do menu. O sistema faz o resto, automatizando o atendimento.</p>
            </div>
            <div className="glass-card p-8 rounded-3xl hover:border-brand-blue/50 transition-all hover:-translate-y-1">
              <ShieldCheck size={40} className="text-brand-blue mb-6" />
              <h3 className="text-xl font-bold mb-3">Mais profissionalismo</h3>
              <p className="text-gray-400">Seu negócio passa a oferecer uma experiência de compra moderna, confiável e inspiradora.</p>
            </div>
            <div className="glass-card p-8 rounded-3xl hover:border-orange-500/50 transition-all hover:-translate-y-1">
              <Clock size={40} className="text-orange-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">Economia de tempo e menos erros</h3>
              <p className="text-gray-400">Nada de cálculos manuais, pedidos confusos ou informações perdidas em mensagens.</p>
            </div>
            <div className="glass-card p-8 rounded-3xl hover:border-brand-green/50 transition-all hover:-translate-y-1">
              <Tag size={40} className="text-brand-green mb-6" />
              <h3 className="text-xl font-bold mb-3">Promoções sob seu controle</h3>
              <p className="text-gray-400">Ative ou desative promoções quando quiser, sem refazer cardápio ou enviar novos arquivos.</p>
            </div>
            <div className="glass-card p-8 rounded-3xl hover:border-brand-blue/50 transition-all hover:-translate-y-1">
              <Users size={40} className="text-brand-blue mb-6" />
              <h3 className="text-xl font-bold mb-3">Cadastro completo dos clientes</h3>
              <p className="text-gray-400">Tenha o histórico e datas especiais para criar ações promocionais e fidelizar quem já compra.</p>
            </div>
            <div className="glass-card p-8 rounded-3xl hover:border-orange-500/50 transition-all hover:-translate-y-1">
              <Repeat size={40} className="text-orange-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">Mais vendas recorrentes</h3>
              <p className="text-gray-400">Com pedidos organizados e uma experiência simples, seus clientes compram novamente com facilidade.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="sobre" className="py-24 bg-white text-[#0A1E29] overflow-hidden scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl">
                <img src={FOUNDER_IMAGE} alt="Fundadora" className="w-full h-auto object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-4 md:right-0 z-20 bg-[#0A1E29] text-white p-6 rounded-3xl shadow-2xl max-w-[280px]">
                <TrendingUp className="text-brand-green mb-3" size={24} />
                <p className="text-sm italic leading-relaxed">"Organização não é luxo. É estratégia para quem quer faturar mais."</p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-brand-blue font-bold uppercase tracking-widest text-sm mb-4 block">SOBRE NÓS</span>
              <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
                A solução que nasceu da <span className="text-brand-green">experiência real</span> de quem empreende
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>A <strong className="text-[#0A1E29]">EASY BYZ CREATOR</strong> surgiu porque eu vivi exatamente a dor que você enfrenta hoje...</p>
                <p>Ao organizar minha rotina com aplicativos, consegui economizar tempo, reduzir custos e abrir espaço para captar mais clientes.</p>
                <p>Criamos apps simples, acessíveis e totalmente em português, pensados exclusivamente para the empreendedor que quer crescer.</p>
              </div>
              <div className="mt-10 flex flex-col items-end">
                <img src={SIGNATURE_IMAGE} alt="Assinatura" className="h-20 w-auto mb-2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Niches */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">Para quem o Easy Menu é ideal</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Desenvolvido para os heróis e heroínas do dia a dia, que cozinham, vendem, atendem e ainda precisam se organizar.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Quem vende salgados, doces e bolos por encomenda", icon: <ChefHat size={32} /> },
              { label: "Cozinhas caseiras e marmitas", icon: <PackageCheck size={32} /> },
              { label: "Comida japonesa e menus personalizados", icon: <Zap size={32} /> },
              { label: "Qualquer negócio que hoje usa PDF ou fotos para vender", icon: <ImageIcon size={32} /> },
            ].map((niche, idx) => (
              <div 
                key={idx} 
                className="glass-card p-6 md:p-8 rounded-2xl text-center group cursor-pointer transition-all duration-300 hover:bg-brand-green hover:text-brand-dark"
              >
                <div className="mb-4 inline-block transform transition-transform group-hover:scale-110">
                  {niche.icon}
                </div>
                <p className="font-bold text-sm md:text-base leading-snug">{niche.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing and Final CTA */}
      <section id="cta" className="py-24 relative overflow-hidden bg-[#0A1E29] scroll-mt-20">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-green/10 to-brand-blue/10 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">Seu cardápio pode vender por você!</h2>
          <p className="text-xl text-gray-300 mb-16 max-w-4xl mx-auto leading-relaxed">
            Pare de perder tempo no WhatsApp e transforme seus pedidos em um processo simples, automático e profissional com o <span className="text-brand-green font-bold text-2xl">Easy Menu</span>.
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16 text-left">
            {/* PLANO MENSAL */}
            <div className="bg-white rounded-[60px] p-10 md:p-14 text-[#0A1E29] shadow-2xl flex flex-col items-center text-center group transition-all duration-500 hover:scale-[1.02]">
              <span className="text-gray-400 font-bold tracking-widest text-sm mb-6 uppercase">PLANO MENSAL</span>
              <div className="flex flex-col items-center mb-6">
                <span className="text-6xl md:text-7xl font-black mb-2 tracking-tighter">R$ 124,90</span>
                <span className="text-gray-500 font-bold uppercase text-xs tracking-wider">cobrança mensal</span>
              </div>
              
              <ul className="my-10 space-y-5 w-full text-left max-w-[280px]">
                <li className="flex items-center gap-3 font-bold text-sm md:text-base">
                  <CheckCircle2 size={24} className="text-brand-blue shrink-0" />
                  <span>Acesso total à estrutura do Easy Menu</span>
                </li>
                <li className="flex items-center gap-3 font-bold text-sm md:text-base">
                  <CheckCircle2 size={24} className="text-brand-blue shrink-0" />
                  <span>Pagamento recorrente via boleto/pix</span>
                </li>
                <li className="flex items-center gap-3 font-bold text-sm md:text-base">
                  <CheckCircle2 size={24} className="text-brand-blue shrink-0" />
                  <span>+ Taxa de Setup inicial de apenas R$ 199,00</span>
                </li>
              </ul>

              <a 
                href={`${WA_BASE}${MSGS.mensal}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-6 bg-brand-dark text-white font-black rounded-[20px] text-xl hover:scale-105 transition-transform uppercase tracking-wider shadow-lg flex items-center justify-center"
              >
                ASSINAR PLANO MENSAL
              </a>
            </div>

            {/* PLANO ANUAL – À Vista */}
            <div className="bg-gradient-to-br from-[#00E6A8] via-[#00CFFF] to-[#009fb7] rounded-[60px] p-10 md:p-14 text-brand-dark shadow-2xl flex flex-col items-center text-center relative group transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute top-6 right-6 bg-white/30 backdrop-blur-md px-5 py-2 rounded-full border border-white/40 shadow-sm">
                <span className="text-brand-dark text-[10px] font-black uppercase tracking-widest">MELHOR VALOR</span>
              </div>
              
              <span className="text-brand-dark/70 font-bold tracking-widest text-sm mb-6 uppercase">PLANO ANUAL – ECONOMIZE</span>
              <div className="flex flex-col items-center mb-6">
                <span className="text-6xl md:text-7xl font-black mb-2 tracking-tighter">R$ 1.249</span>
                <span className="text-brand-dark/70 font-bold uppercase text-xs tracking-wider">PAGAMENTO ÚNICO À VISTA</span>
              </div>

              <ul className="my-10 space-y-5 w-full text-left max-w-[280px]">
                <li className="flex items-center gap-3 font-bold text-sm md:text-base">
                  <CheckCircle2 size={24} className="text-brand-dark/50 shrink-0" />
                  <span>Taxa de Setup inclusa como cortesia</span>
                </li>
                <li className="flex items-center gap-3 font-bold text-sm md:text-base">
                  <CheckCircle2 size={24} className="text-brand-dark/50 shrink-0" />
                  <span>Pagamento único via Pix</span>
                </li>
                <li className="flex items-center gap-3 font-bold text-sm md:text-base">
                  <CheckCircle2 size={24} className="text-brand-dark/50 shrink-0" />
                  <span>Economize 2 meses de mensalidade</span>
                </li>
              </ul>

              <a 
                href={`${WA_BASE}${MSGS.anual}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-6 bg-white text-brand-dark font-black rounded-[20px] text-xl hover:scale-105 transition-transform uppercase tracking-wider shadow-lg flex items-center justify-center"
              >
                ASSINAR PLANO ANUAL
              </a>
            </div>
          </div>

          <div className="mb-16 space-y-4 max-w-5xl mx-auto px-4">
            <p className="text-gray-400 text-base md:text-lg italic leading-relaxed">
              Sem taxas ocultas. Transparência total na sua jornada profissional.<br />
              Os valores atuais são promocionais e válidos até 25 de fevereiro, como parte do lançamento do Easy Menu.<br />
              Após essa data, os planos e a taxa de setup serão reajustados.
            </p>
            <p className="text-gray-500 text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold opacity-60">
              Valores após 25/02: Plano mensal R$ 149,90 + setup R$ 249 | Plano anual R$ 1.490 + setup 125,00
            </p>
          </div>

          <a 
            href={`${WA_BASE}${MSGS.transformar}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 px-8 py-5 md:px-12 md:py-6 bg-brand-gradient text-brand-dark font-black text-lg md:text-2xl rounded-full cta-button shadow-2xl group transition-all text-center leading-tight mx-auto"
          >
            QUERO MEU SISTEMA DE VENDAS 
            <ArrowRight size={24} className="md:w-[28px] md:h-[28px] group-hover:translate-x-2 transition-transform shrink-0" />
          </a>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-brand-dark relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Ficou com alguma dúvida?
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Entenda os detalhes de como o Easy Flow se adapta ao seu negócio.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((item, index) => (
              <div 
                key={index}
                className={`glass-card rounded-[20px] overflow-hidden transition-all duration-300 border border-white/10 ${openFaqIndex === index ? 'border-brand-green/30 shadow-[0_0_30px_rgba(0,230,168,0.05)]' : 'hover:border-white/20'}`}
              >
                <button 
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <CircleHelp size={28} className={`${openFaqIndex === index ? 'text-brand-green' : 'text-brand-green/70'} transition-colors shrink-0`} />
                    <span className={`text-lg md:text-xl font-bold transition-colors ${openFaqIndex === index ? 'text-white' : 'text-gray-200'}`}>
                      {item.question}
                    </span>
                  </div>
                  {openFaqIndex === index ? (
                    <ChevronUp size={24} className="text-brand-green shrink-0" />
                  ) : (
                    <ChevronDown size={24} className="text-gray-500 shrink-0" />
                  )}
                </button>
                
                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openFaqIndex === index ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-6 md:px-8 pb-8 pt-2">
                    <div className="h-px w-full bg-white/5 mb-6"></div>
                    <p className="text-gray-400 text-lg leading-relaxed whitespace-pre-line">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-black/40">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <img src={LOGO_URL} alt="Easy Byz Creator Logo" className="h-12 w-auto mb-4 opacity-90" />
            <p className="text-gray-500 text-sm">© 2026 Easy Byz Creator. Todos os direitos reservados.</p>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <span className="text-gray-400 text-sm mb-1">Suporte & Consultoria</span>
            <a href="mailto:contato@easybyzcreator.com" className="text-brand-blue font-bold text-xl md:text-2xl hover:underline transition-all">contato@easybyzcreator.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
