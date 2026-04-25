import React from 'react';

// Íconos SVG integrados
const ShieldIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>);
const InfoIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>);
const CartIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path></svg>);

// Mapeo seguro de colores para Tailwind
const colorStyles = {
  blue: { text: 'text-blue-400', borderHover: 'hover:border-blue-500', icon: 'text-blue-500', btn: 'bg-blue-600 hover:bg-blue-500' },
  zinc: { text: 'text-zinc-400', borderHover: 'hover:border-zinc-500', icon: 'text-zinc-500', btn: 'bg-zinc-600 hover:bg-zinc-500' },
  red: { text: 'text-red-400', borderHover: 'hover:border-red-500', icon: 'text-red-500', btn: 'bg-red-600 hover:bg-red-500' }
};

const UniformCard = ({ title, price, description, items, imageUrl, accentColor, whatsappMessage }) => {
  const phoneNumber = "573053742678"; 
  const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const style = colorStyles[accentColor] || colorStyles.blue;

  return (
    <div className={`bg-slate-800 rounded-2xl border-2 border-slate-700 ${style.borderHover} transition-all duration-300 overflow-hidden flex flex-col group shadow-lg shadow-black/50`}>
      {/* Fondo blanco puro para fusionar los JPGs */}
      <div className="h-72 flex items-center justify-center p-4 relative overflow-hidden bg-white">
        <img 
          src={imageUrl} 
          alt={title} 
          /* Se eliminó el drop-shadow para evitar que el cuadro blanco flote, y se ajustó el zoom (scale-105) */
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 opacity-95 group-hover:opacity-100 mix-blend-multiply"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/600x800/1e293b/ffffff?text=Falta+Imagen";
          }}
        />
        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-xl z-20">
          <p className="text-sm font-black text-white italic tracking-wider">{price}</p>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col z-10 bg-gradient-to-b from-slate-900 to-slate-800">
        <h3 className={`text-2xl font-black uppercase italic ${style.text} mb-2 drop-shadow-md`}>{title}</h3>
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">{description}</p>
        <div className="mt-auto space-y-3 bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
          {items.map((item, i) => (
            <div key={i} className="flex items-start gap-3 text-xs text-slate-300 font-medium">
              <ShieldIcon className={`w-4 h-4 ${style.icon} shrink-0 mt-0.5`} />
              <span>{item}</span>
            </div>
          ))}
        </div>
        
        <a 
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-6 w-full py-3 rounded-xl ${style.btn} text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer`}
        >
          <CartIcon className="w-4 h-4" />
          Reservar Cupo
        </a>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 p-6 md:p-12 text-white font-sans selection:bg-blue-500 selection:text-white">
      <div className="max-w-6xl mx-auto space-y-16">
        
        <header className="text-center space-y-6 pt-8">
          <div className="inline-flex items-center gap-2 bg-blue-900/30 text-blue-400 px-5 py-2 rounded-full border border-blue-500/30 text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-900/20">
            <ShieldIcon className="w-4 h-4" />
            Equipamiento Oficial 2026
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter italic drop-shadow-2xl">
            VESTIR COMO UN <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">TIBURÓN</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto font-medium text-lg leading-relaxed">
          Nuestra indumentaria está diseñada para la precisión, la velocidad y el orgullo de pertenecer a la familia más fuerte del voleibol bogotano.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          <UniformCard 
            title="Camiseta de Juego"
            price="$40.000"
            accentColor="blue"
            imageUrl="/Camiseta.jpeg" 
            description="La piel esencial para la batalla. Transpirable, ligera y con el escudo Shark en el pecho, diseñada para la máxima movilidad en la cancha."
            items={["Uso obligatorio en torneos oficiales", "El número de dorsal depende de disponibilidad", "Corte atlético y aerodinámico"]}
            whatsappMessage="¡Hola, Familia Shark! 🦈 Quiero reservar mi Camiseta de Juego Azul."
          />
          <UniformCard 
            title="Buso Shark"
            price="$120.000"
            accentColor="zinc"
            imageUrl="/Buso.jpg" 
            description="Protección y estilo para el calentamiento. Diseño cerrado premium (sin cremallera) para mantener la temperatura y máxima comodidad."
            items={["Color: Negro profundo", "Diseño cerrado (sin cremallera frontal)", "Material de alta durabilidad y retención térmica"]}
            whatsappMessage="¡Hola, Familia Shark! 🦈 Quiero reservar mi Buso Negro."
          />
          <UniformCard 
            title="Kit Sudadera"
            price="$190.000"
            accentColor="red"
            imageUrl="/Sudadera.jpeg" 
            description="El set completo de autoridad. Incluye chaqueta y pantalón térmico para representar al club con elegancia. Distintivo diseño en rojo y negro."
            items={["Color: Rojo Shark con detalles oscuros", "Ajuste ergonómico para atletas", "Bolsillos reforzados con seguridad"]}
            whatsappMessage="¡Hola, Familia Shark! 🦈 Quiero reservar mi Kit Sudadera Rojo."
          />
        </div>

        <div className="bg-gradient-to-r from-blue-900/20 to-slate-900 border-2 border-blue-500/20 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-2xl shadow-blue-900/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
          
          <div className="bg-blue-600/20 p-5 rounded-2xl border border-blue-500/30 z-10">
            <InfoIcon className="w-10 h-10 text-blue-400" />
          </div>
          
          <div className="flex-1 space-y-3 z-10">
            <h4 className="text-2xl font-black uppercase italic text-white tracking-wide">Información Logística de Pedido</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              Mandamos a fabricar los uniformes una vez se alcance el <strong className="text-blue-400">quórum mínimo (8 a 12 prendas)</strong>. 
              El número en la espalda depende de la disponibilidad (las camisetas exclusivas para entrenamiento pueden no llevar número). <br/>
              <span className="text-white font-medium mt-2 block">¡Asegura tu piel en la próxima tanda de producción!</span>
            </p>
          </div>
          
          <div className="flex items-center gap-6 bg-slate-950/50 p-6 rounded-2xl border border-slate-800 z-10">
            <div className="text-center">
              <p className="text-3xl font-black text-blue-400">8-12</p>
              <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mt-1">Quórum<br/>Mínimo</p>
            </div>
            <div className="w-px h-16 bg-slate-800" />
            <div className="text-center">
              <p className="text-3xl font-black text-blue-400">100%</p>
              <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mt-1">Identidad<br/>Shark</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;