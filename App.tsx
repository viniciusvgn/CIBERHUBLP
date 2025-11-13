import React, { useState } from 'react';

// --- Icon Components ---

const CodeBracketIcon: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
    </svg>
);

const MegaphoneIcon: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 100 15h8.05a1.5 1.5 0 001.442-1.158l1.5-6A1.5 1.5 0 0019.5 9h-3.75a1.5 1.5 0 00-1.5 1.5v2.25c0 .414.336.75.75.75h2.25a.75.75 0 00.75-.75v-2.25a.75.75 0 00-.75-.75h-.75m-5.25 4.5A2.25 2.25 0 0010.5 18h-3.375a.75.75 0 01-.75-.75V10.5a.75.75 0 01.75-.75h3.375c1.24 0 2.25 1.01 2.25 2.25s-1.01 2.25-2.25 2.25z" />
    </svg>
);

const RocketLaunchIcon: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a14.95 14.95 0 00-5.84-2.56m0 0a14.95 14.95 0 00-2.56-5.84m2.56 5.84a6 6 0 01-7.38-5.84m12.18 0a14.95 14.95 0 00-2.56 5.84m2.56-5.84a14.95 14.95 0 00-5.84 2.56m5.84-2.56L21 4.5l-5.84 2.56z" />
    </svg>
);

const ChartBarIcon: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
);

const UserGroupIcon: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.284.14A2.25 2.25 0 0111.25 15.5h1.5a2.25 2.25 0 012.25 2.25v.083c-1.002.072-2.016.14-3 .149m-3.13-2.583a2.25 2.25 0 012.25-2.25h1.5a2.25 2.25 0 012.25 2.25v.083A9.15 9.15 0 0013.5 18.72m-3.13-2.583A2.25 2.25 0 007.5 15.5h-1.5a2.25 2.25 0 00-2.25 2.25v.083c1.002.072 2.016.14 3 .149m-3.13-2.583a2.25 2.25 0 00-2.25 2.25v.083m15-10.5a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75zM12 9.75a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0112 9.75zM4.5 9.75a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75z" />
    </svg>
);

// --- Page Components ---

const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navLinks = [
        { name: 'Serviços', href: '#services' },
        { name: 'Benefícios', href: '#benefits' },
        { name: 'Contato', href: '#contact' },
    ];
    const whatsappLink = "https://wa.me/551120854454";

    return (
        <header className="bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
            <nav className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <a href="#" className="text-2xl font-bold text-white tracking-wider">
                        CIBER<span className="text-blue-500">HUB</span>®
                    </a>
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a key={link.name} href={link.href} className="text-gray-300 hover:text-blue-400 transition-colors duration-300">{link.name}</a>
                        ))}
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                            Fale Conosco
                        </a>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 focus:outline-none">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
                            </svg>
                        </button>
                    </div>
                </div>
                {isOpen && (
                    <div className="md:hidden mt-4 flex flex-col space-y-4">
                        {navLinks.map((link) => (
                             <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-blue-400 transition-colors duration-300">{link.name}</a>
                        ))}
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)} className="bg-blue-600 text-white font-semibold text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                            Fale Conosco
                        </a>
                    </div>
                )}
            </nav>
        </header>
    );
};

const Hero: React.FC = () => (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 py-20 md:py-32">
        <div className="container mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4">
                Transformamos Cliques em <span className="text-blue-500">Clientes</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Aumente suas vendas com sites profissionais e anúncios patrocinados que conectam sua empresa aos clientes certos, no momento exato da busca.
            </p>
            <a href="https://wa.me/551120854454" target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-blue-700 transition-transform transform hover:scale-105 duration-300 inline-block">
                Quero Aumentar Minhas Vendas
            </a>
        </div>
    </section>
);

const Services: React.FC = () => (
    <section id="services" className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white">Nossas Soluções para o seu Sucesso</h2>
                <p className="text-gray-400 mt-2 max-w-2xl mx-auto">Focamos no que realmente importa: gerar resultados para o seu negócio.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
                <div
                    className="relative bg-cover bg-center p-8 rounded-xl border border-slate-700 transform hover:-translate-y-2 transition-transform duration-300 overflow-hidden"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop')" }}
                >
                     <div className="absolute inset-0 bg-slate-800/90 backdrop-blur-sm"></div>
                     <div className="relative z-10">
                        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-600/20 text-blue-400 mb-6">
                            <CodeBracketIcon className="h-8 w-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Criação de Sites Profissionais</h3>
                        <p className="text-gray-400">
                            Desenvolvemos sites modernos, rápidos e otimizados para conversão. Uma vitrine digital que transmite credibilidade, atrai clientes e funciona perfeitamente em qualquer dispositivo.
                        </p>
                    </div>
                </div>
                <div 
                    className="relative bg-cover bg-center p-8 rounded-xl border border-slate-700 transform hover:-translate-y-2 transition-transform duration-300 overflow-hidden"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1611162616805-669c3fa0de13?q=80&w=2070&auto=format&fit=crop')" }}
                >
                    <div className="absolute inset-0 bg-slate-800/90 backdrop-blur-sm"></div>
                    <div className="relative z-10">
                        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-600/20 text-blue-400 mb-6">
                            <MegaphoneIcon className="h-8 w-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Anúncios Patrocinados</h3>
                        <p className="text-gray-400">
                            Criamos e gerenciamos campanhas de anúncios no Google e Redes Sociais. Direcionamos seus investimentos para o público certo, maximizando seu retorno e gerando leads qualificados.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Benefits: React.FC = () => {
    const benefitsList = [
        {
            icon: <RocketLaunchIcon className="h-10 w-10 text-blue-400" />,
            title: "Aumento de Vendas e Lucro",
            description: "Nossas estratégias são desenhadas para impactar diretamente seu faturamento."
        },
        {
            icon: <ChartBarIcon className="h-10 w-10 text-blue-400" />,
            title: "Melhor Posicionamento Online",
            description: "Colocamos sua marca na frente de quem busca pelo seu produto ou serviço."
        },
        {
            icon: <UserGroupIcon className="h-10 w-10 text-blue-400" />,
            title: "Atração do Cliente Certo",
            description: "Segmentamos suas campanhas para alcançar seu público-alvo com precisão."
        }
    ];

    return (
        <section id="benefits" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Sua Empresa em Destaque</h2>
                    <p className="text-gray-400 mt-2 max-w-2xl mx-auto">Veja como podemos impulsionar o seu crescimento no ambiente digital.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {benefitsList.map((benefit, index) => (
                        <div key={index} className="text-center p-6 bg-slate-800/50 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20">
                            <div className="flex justify-center mb-4">
                                {benefit.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                            <p className="text-gray-400">{benefit.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ContactForm: React.FC = () => {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const message = formData.get('message');
        
        let text = `Olá! Gostaria de um orçamento.\n\n*Nome:* ${name}\n*E-mail:* ${email}`;
        
        if (phone) {
            text += `\n*Telefone:* ${phone}`;
        }
        
        text += `\n*Mensagem:* ${message}`;

        const whatsappURL = `https://wa.me/551120854454?text=${encodeURIComponent(text)}`;
        
        window.open(whatsappURL, '_blank');
        e.currentTarget.reset();
    };

    return (
        <section id="contact" className="py-20 bg-slate-900">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Pronto para Acelerar seu Crescimento?</h2>
                    <p className="text-gray-400 mt-2 max-w-2xl mx-auto">Fale conosco pelo WhatsApp ou, se preferir, preencha o formulário abaixo.</p>
                </div>
                <div className="max-w-xl mx-auto bg-slate-800 p-8 rounded-xl border border-slate-700">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-gray-300 mb-2">Nome</label>
                            <input type="text" id="name" name="name" required className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-gray-300 mb-2">E-mail</label>
                            <input type="email" id="email" name="email" required className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                         <div className="mb-4">
                            <label htmlFor="phone" className="block text-gray-300 mb-2">Telefone</label>
                            <input type="tel" id="phone" name="phone" className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="message" className="block text-gray-300 mb-2">Mensagem</label>
                            <textarea id="message" name="message" rows={4} required className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                            Enviar Mensagem
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

const WhatsAppButton: React.FC = () => (
    <a
        href="https://wa.me/551120854454"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco no WhatsApp"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transform transition-all duration-300 z-50 flex items-center justify-center"
    >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="h-8 w-8">
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.8 0-67.6-9.2-97.2-26.7l-7-4.1-72.5 19 19.3-71.1-4.5-7.4c-18.5-30.6-28.2-66.2-28.2-103.3 0-109.4 88.9-198.4 198.4-198.4 53 0 102.3 20.5 139.8 58 37.4 37.4 57.9 86.8 57.9 139.8 0 109.5-88.9 198.4-198.4 198.4zm83.8-238.9c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
        </svg>
    </a>
);


const Footer: React.FC = () => (
    <footer className="bg-slate-800 border-t border-slate-700 py-8">
        <div className="container mx-auto px-6 text-center text-gray-400">
            <a href="#" className="text-xl font-bold text-white tracking-wider">
                CIBER<span className="text-blue-500">HUB</span>®
            </a>
            <p className="mt-4">Impulsionando o crescimento digital do seu negócio.</p>
            <p className="mt-2 text-sm">&copy; {new Date().getFullYear()} CIBERHUB®. Todos os direitos reservados. CNPJ: 51.814.334/0001-30</p>
        </div>
    </footer>
);


const App: React.FC = () => {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Services />
                <Benefits />
                <ContactForm />
            </main>
            <Footer />
            <WhatsAppButton />
        </>
    );
};

export default App;
