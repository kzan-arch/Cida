'use client'

import { useState } from 'react'

function MapPin(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 21s-6-5.35-6-10a6 6 0 1 1 12 0c0 4.65-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.5" />
    </svg>
  )
}

function Phone(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.89.33 1.76.63 2.59a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l.49-.2a2 2 0 0 1 2.11.45c.83.3 1.7.51 2.59.63A2 2 0 0 1 22 16.92Z" />
    </svg>
  )
}

function Clock(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function Instagram(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
      <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
    </svg>
  )
}

function Facebook(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function ChefHat(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 13.5V19a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-5.5" />
      <path d="M8 13.5V8.5a2 2 0 0 1 4 0v5" />
      <path d="M12 8.5a2 2 0 0 1 4 0v5" />
      <path d="M8 8.5a4 4 0 1 1 8 0" />
      <path d="M6 5a2 2 0 0 1 4 0" />
      <path d="M14 5a2 2 0 0 1 4 0" />
    </svg>
  )
}

function Wine(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M8 3h8" />
      <path d="M12 3v7c0 2.5-2 4-2 4h4s-2-1.5-2-4V3" />
      <path d="M8 14h8" />
      <path d="M9 14l-1 7h8l-1-7" />
    </svg>
  )
}

function Star(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" {...props}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

export default function Home() {
  const [activeSection, setActiveSection] = useState('home')

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50 overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap' );
        
        * {
          font-family: 'Inter', sans-serif;
        }
        
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Playfair Display', serif;
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #d64545 0%, #c9a961 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .glass-effect {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .card-hover {
          transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
        }
        
        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(214, 69, 69, 0.2);
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #d64545 0%, #c9a961 100%);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(214, 69, 69, 0.3);
        }
        
        .btn-primary:active {
          transform: translateY(0);
        }
      `}</style>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-4">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-amber-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all">
              <span className="text-white font-bold text-xl">TC</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Tia Cida</h1>
              <p className="text-xs text-slate-400">Restaurante & Choperia</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-12">
            {['Início', 'Sobre', 'Cardápio', 'Localização', 'Contato'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().replace('ã', 'a'))}
                className="text-sm font-medium text-slate-300 hover:text-red-500 transition-colors relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-600 to-amber-600 group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </nav>

          <button
            className="btn-primary text-white px-6 py-2.5 rounded-lg font-semibold shadow-lg"
            onClick={() => window.open('https://wa.me/5535992474830', '_blank' )}
          >
            Reservar
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/manus-storage/hero-restaurante_f4677ac3.png')",
            backgroundAttachment: 'fixed',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <div className="mb-6 inline-block">
            <span className="text-red-500 text-sm font-bold tracking-widest uppercase px-4 py-2 glass-effect rounded-full">
              ✨ Bem-vindo ao Tia Cida
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight text-white drop-shadow-lg">
            Comida Caseira de <span className="gradient-text">Qualidade</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-10 font-light max-w-2xl mx-auto">
            Desde 2010, servindo com amor e dedicação. Onde tradição encontra sofisticação em cada prato.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="btn-primary text-white px-8 py-3 rounded-lg font-semibold"
              onClick={() => scrollToSection('cardapio')}
            >
              Ver Cardápio
            </button>
            <button
              className="border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-lg font-semibold transition-all"
              onClick={() => scrollToSection('localizacao')}
            >
              Localização
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-1 bg-gradient-to-r from-slate-950 via-red-600 to-slate-950" />

      {/* Sobre Section */}
      <section id="sobre" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 group">
              <img
                src="https://tse4.mm.bing.net/th/id/OIP.R182jqYBRl1k_i-gJqvn4QAAAA?r=0&cb=thfvnextfalcon4&rs=1&pid=ImgDetMain&o=7&rm=3"
                alt="Ambiente Tia Cida"
                className="rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-500 group-hover:scale-105"
              />
            </div>

            <div className="order-1 md:order-2">
              <h2 className="text-5xl md:text-6xl font-bold mb-8">
                Nossa <span className="gradient-text">História</span>
              </h2>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed font-light">
                O Tia Cida nasceu de um sonho simples: levar para a mesa de Lavras a comida caseira feita com amor, qualidade e dedicação. Cada prato é preparado com ingredientes frescos e o tempero que só quem faz com o coração consegue.
              </p>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed font-light">
                Somos mais que um restaurante. Somos um espaço onde famílias se reúnem, amigos celebram e a comida boa é a estrela do dia. Nossa choperia oferece as melhores cervejas artesanais para acompanhar sua refeição.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="glass-effect p-6 rounded-xl card-hover">
                  <ChefHat className="w-8 h-8 text-red-500 mb-3" />
                  <h3 className="font-bold mb-2 text-white">Comida Caseira</h3>
                  <p className="text-sm text-slate-400">Receitas tradicionais com qualidade</p>
                </div>
                <div className="glass-effect p-6 rounded-xl card-hover">
                  <Wine className="w-8 h-8 text-amber-500 mb-3" />
                  <h3 className="font-bold mb-2 text-white">Choperia Premium</h3>
                  <p className="text-sm text-slate-400">Cervejas artesanais selecionadas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-1 bg-gradient-to-r from-slate-950 via-red-600 to-slate-950" />

      {/* Cardápio Section */}
      <section id="cardapio" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              Nosso <span className="gradient-text">Cardápio</span>
            </h2>
            <p className="text-lg text-slate-400">Destaques da nossa culinária refinada</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Comida Caseira',
                desc: 'Receitas tradicionais preparadas diariamente com ingredientes frescos e muito amor.',
                image: 'https://tse2.mm.bing.net/th/id/OIP.dIAFIrKk38VPVVxbQ1yHKwHaJQ?r=0&cb=thfvnextfalcon4&rs=1&pid=ImgDetMain&o=7&rm=3',
                tag: 'Self-Service',
                icon: ChefHat,
              },
              {
                title: 'Chopp Artesanal',
                desc: 'Seleção especial de cervejas artesanais para acompanhar seu almoço ou happy hour.',
                image: 'https://tse4.mm.bing.net/th/id/OIP.NU0maK0UteUr3jrS7-qrJAHaJQ?r=0&cb=thfvnextfalcon4&rs=1&pid=ImgDetMain&o=7&rm=3',
                tag: 'Premium',
                icon: Wine,
              },
              {
                title: 'Marmitex',
                desc: 'Leve a qualidade do Tia Cida para sua casa. Marmitex preparado com cuidado.',
                image: 'https://tse3.mm.bing.net/th/id/OIP.b9YL1lyITp6smmOvbT0MBwHaE7?r=0&cb=thfvnextfalcon4&rs=1&pid=ImgDetMain&o=7&rm=3',
                tag: 'Delivery',
                icon: ChefHat,
              },
            ].map((item, idx) => (
              <div key={idx} className="glass-effect rounded-2xl overflow-hidden card-hover group">
                <div className="relative overflow-hidden h-56">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <item.icon className="w-5 h-5 text-red-500" />
                    <span className="text-xs font-bold text-red-500 uppercase tracking-wider">{item.tag}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button
              className="btn-primary text-white px-8 py-4 rounded-lg font-semibold shadow-lg text-lg"
              onClick={() => window.open('https://www.ifood.com.br', '_blank' )}
            >
              Ver Cardápio Completo no iFood
            </button>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-1 bg-gradient-to-r from-slate-950 via-red-600 to-slate-950" />

      {/* Horários e Localização */}
      <section id="localizacao" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold mb-10 flex items-center gap-3">
                <Clock className="w-10 h-10 text-red-500" />
                Horários
              </h2>
              <div className="space-y-4">
                {[
                  { day: 'Terça a Sexta', time: '11:00 - 15:00 | 18:00 - 23:00' },
                  { day: 'Sábado', time: '11:00 - 23:00' },
                  { day: 'Domingo', time: '11:00 - 22:00' },
                  { day: 'Segunda', time: 'Fechado', closed: true },
                ].map((item, idx) => (
                  <div key={idx} className="glass-effect p-4 rounded-lg flex justify-between items-center">
                    <span className="font-semibold text-white">{item.day}</span>
                    <span className={item.closed ? 'text-red-500 font-bold' : 'text-slate-400'}>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-4xl font-bold mb-10 flex items-center gap-3">
                <MapPin className="w-10 h-10 text-red-500" />
                Localização
              </h2>
              <div className="glass-effect p-8 rounded-2xl">
                <p className="text-lg font-bold mb-3 text-white">Tia Cida Restaurante e Choperia</p>
                <p className="text-slate-300 mb-6 font-light leading-relaxed">
                  Rua Comendador José Esteves, 737  

                  Centro - Lavras, MG 37200-176  

                  Brasil
                </p>
                <button
                  className="w-full border-2 border-red-500 text-red-500 hover:bg-red-500/10 px-4 py-3 rounded-lg font-semibold transition-all"
                  onClick={() => window.open('https://www.bing.com/maps/search?mepi=57%7E%7EEmbedded%7ELargeMapLink&ty=18&v=2&sV=1&FORM=MIRE&q=Rua+Comendador+Jos%C3%A9+Esteves%2C+737%2C+Lavras+-+MG%2C+37200-176&ppois=-21.2406704_-44.9969429_Rua+Comendador+Jos%C3%A9+Esteves%2C+737%2C+Lavras+-+MG%2C+37200-176_%7E&cp=-21.240670%7E-44.996943&lvl=11&style=r', '_blank' )}
                >
                  Ver no Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-1 bg-gradient-to-r from-slate-950 via-red-600 to-slate-950" />

      {/* Contato Section */}
      <section id="contato" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              Entre em <span className="gradient-text">Contato</span>
            </h2>
            <p className="text-lg text-slate-400">Fale conosco e faça sua reserva</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Phone, title: 'Telefone', value: '(35) 3822-7310', action: 'tel:+553538227310' },
              { icon: Phone, title: 'WhatsApp', value: '(35) 99247-4830', action: 'https://wa.me/5535992474830' },
              { icon: Instagram, title: 'Instagram', value: '@restaurante.tiacida', action: 'https://instagram.com/restaurante.tiacida' },
            ].map((item, idx ) => (
              <div key={idx} className="glass-effect p-8 text-center rounded-2xl card-hover border-t-2 border-red-500">
                <item.icon className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-slate-400 mb-6 font-semibold">{item.value}</p>
                <button
                  className="w-full btn-primary text-white px-4 py-2 rounded-lg font-semibold transition-all"
                  onClick={() => window.open(item.action, '_blank')}
                >
                  Conectar
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-600 to-amber-600 flex items-center justify-center">
                  <span className="text-white font-bold">TC</span>
                </div>
                <div>
                  <h3 className="font-bold text-white">Tia Cida</h3>
                  <p className="text-xs text-slate-500">Restaurante & Choperia</p>
                </div>
              </div>
              <p className="text-sm text-slate-500">Comida caseira de qualidade desde 2010.</p>
            </div>

            {[
              {
                title: 'Menu',
                links: [
                  { label: 'Sobre', id: 'sobre' },
                  { label: 'Cardápio', id: 'cardapio' },
                  { label: 'Localização', id: 'localizacao', href: 'https://goo.gl/maps/tiacida' },
                  { label: 'Contato', id: 'contato' },
                ],
              },
              {
                title: 'Contato',
                links: [
                  { label: '(35) 3822-7310', href: 'tel:+553538227310' },
                  { label: '(35) 99247-4830', href: 'https://wa.me/5535992474830' },
                  { label: '@restaurante.tiacida', href: 'https://instagram.com/restaurante.tiacida' },
                ],
              },
              {
                title: 'Horários',
                links: [
                  { label: 'Ter-Sex: 11:00 - 23:00' },
                  { label: 'Sábado: 11:00 - 23:00' },
                  { label: 'Domingo: 11:00 - 22:00' },
                  { label: 'Segunda: Fechado', special: true },
                ],
              },
            ].map((col, idx ) => (
              <div key={idx}>
                <h4 className="font-bold mb-4 text-red-500">{col.title}</h4>
                <ul className="space-y-2 text-sm text-slate-500">
                  {col.links.map((link, i) => (
                    <li key={i}>
                      {link.id ? (
                        <button onClick={() => scrollToSection(link.id)} className="hover:text-red-500 transition-colors">
                          {link.label}
                        </button>
                      ) : link.href ? (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors">
                          {link.label}
                        </a>
                      ) : (
                        <span className={link.special ? 'text-red-500 font-bold' : ''}>{link.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-slate-500">© 2026 Tia Cida Restaurante e Choperia. Todos os direitos reservados.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="https://instagram.com/restaurante.tiacida" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-red-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com/restaurantepizzariatiacida" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-red-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
   )
}