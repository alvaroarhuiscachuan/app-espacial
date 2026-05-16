import { useState, useEffect } from 'react';

// ================= IMÁGENES Y DATA DE RESPALDO ABSOLUTO =================
// Esta imagen de estrellas fijas se usará como comodín global si CUALQUIER foto de internet falla
const IMAGEN_RESPALDO_GLOBAL = "https://images.unsplash.com/photo-1464802686167-b939a6910659?w=800&auto=format&fit=crop&q=60";

const FALLBACK_NASA = [
  { title: "Nebulosa de Orión", date: "2026-05-16", url: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=600", explanation: "Región de formación estelar masiva situada en la constelación de Orión, analizada mediante espectrometría orbital." },
  { title: "Galaxia de Andrómeda", date: "2026-05-15", url: "https://images.unsplash.com/photo-1539321908154-04927596764d?w=600", explanation: "Estructura espiral gigante localizada a 2.5 millones de años luz, en trayectoria de aproximación a la Vía Láctea." },
  { title: "Pilares de la Creación", date: "2026-05-14", url: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=600", explanation: "Columnas de polvo interestelar y gas hidrógeno ubicadas en la Nebulosa del Águila, capturadas en el espectro visible." }
];

const FALLBACK_PLANETAS = [
  { englishName: "Mercury", gravity: 3.7, density: 5.42, meanRadius: 2439 },
  { englishName: "Venus", gravity: 8.87, density: 5.24, meanRadius: 6051 },
  { englishName: "Earth", gravity: 9.81, density: 5.51, meanRadius: 6371 },
  { englishName: "Mars", gravity: 3.71, density: 3.93, meanRadius: 3389 },
  { englishName: "Jupiter", gravity: 24.79, density: 1.33, meanRadius: 69911 },
  { englishName: "Saturn", gravity: 10.44, density: 0.69, meanRadius: 58232 },
  { englishName: "Uranus", gravity: 8.69, density: 1.27, meanRadius: 25362 },
  { englishName: "Neptune", gravity: 11.15, density: 1.64, meanRadius: 24622 }
];

const FALLBACK_SPACEX = [
  { flight_number: 142, name: "Starlink Group 8-1", details: "Despliegue de constelación de satélites de internet de baja órbita para expandir la cobertura global de banda ancha móvil.", date_utc: "2026-05-20T10:00:00.000Z" },
  { flight_number: 143, name: "Crew-10 Operational Mission", details: "Lanzamiento tripulado comercial hacia la Estación Espacial Internacional con cuatro astronautas para relevo científico de sistemas orbitales.", date_utc: "2026-06-12T14:30:00.000Z" },
  { flight_number: 144, name: "Falcon Heavy / Psyche Asteroid", details: "Misión de exploración profunda dirigida al asteroide metálico único Psyche, situado en el cinturón principal entre Marte y Júpiter.", date_utc: "2026-07-05T18:15:00.000Z" }
];

const IMAGENES_CARRUSEL = [
  {
    titulo: "Pilares de la Creación",
    subtitulo: "Telescopio Espacial James Webb",
    descripcion: "Espectacular guardería estelar en la Nebulosa del Águila, donde densas nubes de gas hidrógeno y polvo cósmico colapsan para dar origen a nuevos sistemas solares.",
    url: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=1200"
  },
  {
    titulo: "Galaxia Espiral de Andrómeda",
    subtitulo: "Observatorio del Cosmos Profundo",
    descripcion: "Nuestra vecina galáctica gigante. Contiene más de un billón de estrellas y se aproxima hacia la Vía Láctea a una velocidad descomunal de 300 kilómetros por segundo.",
    url: "https://images.unsplash.com/photo-1539321908154-04927596764d?w=1200"
  },
  {
    titulo: "Nebulosa de la Quilla (Carina)",
    subtitulo: "Exploración de Energía Infrarroja",
    descripcion: "Una de las estructuras cósmicas más masivas y brillantes del cielo nocturno. Es el hogar de estrellas supergigantes propensas a estallar como violentas supernovas.",
    url: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=1200"
  }
];

const DATOS_PLANETAS = {
  Mercury: { nombre: "Mercurio", curiosidad: "Un año aquí dura solo 88 días terrenales, pero un solo día dura casi 59 días de la Tierra.", imagen: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=600" },
  Venus: { nombre: "Venus", curiosidad: "Es el planeta más ardiente del sistema solar. Su atmósfera puede derretir el plomo fácilmente.", imagen: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?w=600" },
  Earth: { nombre: "Tierra", curiosidad: "Nuestro hogar se desplaza por el espacio a unos impresionantes 107,000 km/h.", imagen: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=600" },
  Mars: { nombre: "Marte", curiosidad: "Alberga el Monte Olimpo, el volcán más colosal del sistema solar. Es 3 veces más alto que el Everest.", imagen: "https://images.unsplash.com/photo-1614728423169-3f65fd722b7e?w=600" },
  Jupiter: { nombre: "Júpiter", curiosidad: "Su 'Gran Mancha Roja' es una tormenta gigante activa desde hace más de 300 años.", imagen: "https://images.unsplash.com/photo-1630839437035-dac17da580d0?w=600" },
  Saturn: { nombre: "Saturno", curiosidad: "Sus anillos no son sólidos; están hechos de miles de millones de pedazos de hielo y roca.", imagen: "https://images.unsplash.com/photo-1614314107768-6018061b5b5d?w=600" },
  Uranus: { nombre: "Urano", curiosidad: "Es el único planeta que gira completamente de lado, como una pelota rodando.", imagen: "https://images.unsplash.com/photo-1614313914007-2b4ae8ce32d6?w=600" },
  Neptune: { nombre: "Neptuno", curiosidad: "Sufre de vientos extremos que alcanzan velocidades supersónicas de hasta 2,100 km/h.", imagen: "https://images.unsplash.com/photo-1614299144295-5f30ee511424?w=600" }
};

const MISTERIOS_COSMICOS = [
  { titulo: "Agujeros Negros", subtitulo: "Singularidades del Espaciotiempo", descripcion: "La gravedad es tan extrema que estira los objetos en un proceso científico real llamado 'Espaguetización'.", imagen: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800" },
  { titulo: "Estrellas de Neutrones", subtitulo: "Densidad Absoluta", descripcion: "Son tan densas que una sola cucharadita de su materia pesaría cerca de 6,000 millones de toneladas.", imagen: "https://images.unsplash.com/photo-1518364538800-6bcb3f25da49?w=800" },
  { titulo: "El Silencio del Vacío", subtitulo: "Ausencia de Atmósfera", descripcion: "Al no haber aire, las ondas sonoras no tienen cómo viajar. El universo está en absoluto silencio.", imagen: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800" }
];

function App() {
  const [fotosNasa, setFotosNasa] = useState([]);
  const [planetas, setPlanetas] = useState([]);
  const [cohetes, setCohetes] = useState([]);
  
  const [loadingNasa, setLoadingNasa] = useState(true);
  const [loadingPlanetas, setLoadingPlanetas] = useState(true);
  const [loadingSpaceX, setLoadingSpaceX] = useState(true);
  const [carruselIdx, setCarruselIdx] = useState(0);

  // Función controladora para reemplazar imágenes rotas en caliente
  const manejarErrorImagen = (e) => {
    e.target.onerror = null; // Previene bucles infinitos si la de respaldo también falla
    e.target.src = IMAGEN_RESPALDO_GLOBAL;
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCarruselIdx((prev) => (prev + 1) % IMAGENES_CARRUSEL.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // 1. PETICIÓN API NASA
    fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&count=3')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0 && !data[0].error) {
          setFotosNasa(data);
        } else {
          setFotosNasa(FALLBACK_NASA);
        }
        setLoadingNasa(false);
      })
      .catch(() => {
        setFotosNasa(FALLBACK_NASA);
        setLoadingNasa(false);
      });

    // 2. PETICIÓN API SISTEMA SOLAR
    fetch('https://api.le-systeme-solaire.net/rest/bodies/?filter[]=isPlanet,eq,true')
      .then(res => res.json())
      .then(data => {
        if (data && data.bodies && Array.isArray(data.bodies) && data.bodies.length > 0) {
          const filtrados = data.bodies.filter(b => DATOS_PLANETAS[b.englishName]);
          setPlanetas(filtrados.length > 0 ? filtrados : FALLBACK_PLANETAS);
        } else {
          setPlanetas(FALLBACK_PLANETAS);
        }
        setLoadingPlanetas(false);
      })
      .catch(() => {
        setPlanetas(FALLBACK_PLANETAS);
        setLoadingPlanetas(false);
      });

    // 3. PETICIÓN API SPACEX
    fetch('https://api.spacexdata.com/v4/launches/upcoming')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setCohetes(data.slice(0, 3));
        } else {
          setCohetes(FALLBACK_SPACEX);
        }
        setLoadingSpaceX(false);
      })
      .catch(() => {
        setCohetes(FALLBACK_SPACEX);
        setLoadingSpaceX(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-blue-500/30 scroll-smooth">
      
      {/* HEADER / NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-900 px-6 md:px-12 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2.5 font-semibold text-lg tracking-tight text-white">
          <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.31m7.12 3.48a14.99 14.99 0 01-7.12 3.48m0 0A15.01 15.01 0 013 4.71a14.99 14.99 0 016.63 3.6m0 6.48v4.8M9.63 14.86a6 6 0 01-5.84-7.38h4.8" />
          </svg>
          <span>CosmosHub</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
          <a href="#inicio" className="hover:text-white transition-colors">Inicio</a>
          <a href="#nasa" className="hover:text-white transition-colors">Galería NASA</a>
          <a href="#planetas" className="hover:text-white transition-colors">Explorador Solar</a>
          <a href="#misterios" className="hover:text-white transition-colors">Curiosidades</a>
          <a href="#spacex" className="hover:text-white transition-colors">Misiones SpaceX</a>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 px-3 py-1.5 rounded-full border border-emerald-900/50">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Escudos Activos
        </div>
      </nav>

      {/* SECCIÓN 1: CARRUSEL CON CONTROL DE ERRORES */}
      <section id="inicio" className="py-12 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400 bg-blue-950/40 px-3 py-1 rounded-full border border-blue-900/40">
            Consola Multimedia Principal
          </span>
        </div>

        <div className="relative h-[250px] sm:h-[400px] md:h-[480px] w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-900 group">
          <img 
            src={IMAGENES_CARRUSEL[carruselIdx].url} 
            alt={IMAGENES_CARRUSEL[carruselIdx].titulo} 
            onError={manejarErrorImagen}
            className="w-full h-full object-cover transition-all duration-700 ease-in-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent"></div>
          
          <button onClick={() => setCarruselIdx((carruselIdx - 1 + IMAGENES_CARRUSEL.length) % IMAGENES_CARRUSEL.length)} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/60 text-white border border-slate-800 opacity-0 group-hover:opacity-100 transition-opacity">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
          </button>
          <button onClick={() => setCarruselIdx((carruselIdx + 1) % IMAGENES_CARRUSEL.length)} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/60 text-white border border-slate-800 opacity-0 group-hover:opacity-100 transition-opacity">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
          </button>
        </div>

        <div className="mt-6 bg-slate-900/30 border border-slate-900 rounded-2xl p-6 md:p-8 backdrop-blur-sm min-h-[140px]">
          <span className="text-xs font-mono text-blue-400 tracking-wider block mb-1">{IMAGENES_CARRUSEL[carruselIdx].subtitulo}</span>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight">{IMAGENES_CARRUSEL[carruselIdx].titulo}</h2>
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">{IMAGENES_CARRUSEL[carruselIdx].descripcion}</p>
          <div className="flex justify-center gap-2 mt-6">
            {IMAGENES_CARRUSEL.map((_, i) => (
              <button key={i} onClick={() => setCarruselIdx(i)} className={`h-2 rounded-full transition-all duration-300 ${i === carruselIdx ? 'w-8 bg-blue-500' : 'w-2 bg-slate-800'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN 2: GALERÍA NASA (API 1) */}
      <section id="nasa" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-slate-900">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-blue-400 mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
              <span className="text-xs font-bold uppercase tracking-wider">Multimedia Científica</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">Capturas de Agencias Espaciales</h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md">Flujo asíncrono de imágenes en alta resolución gestionado por instrumentación orbital de la NASA.</p>
        </div>

        {loadingNasa ? (
          <div className="flex justify-center py-16 text-sm font-mono text-blue-500 animate-pulse">Sincronizando flujo espacial...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Array.isArray(fotosNasa) && fotosNasa.map((foto, idx) => (
              <div key={idx} className="bg-slate-900/40 rounded-2xl overflow-hidden border border-slate-900 hover:border-blue-500/30 transition-all group backdrop-blur-sm shadow-lg">
                <div className="overflow-hidden h-64 bg-slate-950">
                  <img 
                    src={foto.url} 
                    alt={foto.title} 
                    onError={manejarErrorImagen}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs text-blue-400 font-mono mb-2">{foto.date}</div>
                  <h3 className="font-semibold text-base text-slate-200 mb-2 truncate group-hover:text-blue-400 transition-colors">{foto.title}</h3>
                  <p className="text-xs text-slate-400 font-light line-clamp-3 leading-relaxed">{foto.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* SECCIÓN 3: EXPLORADOR SOLAR (API 2) */}
      <section id="planetas" className="py-24 px-6 md:px-12 bg-slate-900/10 border-t border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253" /></svg>
                <span className="text-xs font-bold uppercase tracking-wider">Métricas Planetarias</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">Analítica del Sistema Solar</h2>
            </div>
            <p className="text-slate-400 text-sm max-w-md">Datos físicos y dinámicas gravitacionales reales extraídos de bases de datos astronómicas abiertas.</p>
          </div>

          {loadingPlanetas ? (
            <div className="flex justify-center py-16 text-sm font-mono text-emerald-500 animate-pulse">Consultando métricas orbitales...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.isArray(planetas) && planetas.map((p, idx) => {
                const planetaLocal = DATOS_PLANETAS[p.englishName] || { nombre: p.englishName, curiosidad: "Cuerpo celeste bajo análisis.", imagen: IMAGEN_RESPALDO_GLOBAL };
                return (
                  <div key={idx} className="bg-slate-900/30 rounded-2xl border border-slate-900 overflow-hidden hover:border-emerald-500/20 transition-all group backdrop-blur-sm flex flex-col justify-between">
                    <div>
                      <div className="h-44 bg-slate-950 overflow-hidden relative">
                        <img 
                          src={planetaLocal.imagen} 
                          alt={planetaLocal.nombre} 
                          onError={manejarErrorImagen}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                        />
                      </div>
                      <div className="p-5">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">{planetaLocal.nombre}</h3>
                          <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 bg-slate-950 text-slate-400 rounded-md border border-slate-800">Métricas</span>
                        </div>
                        <div className="space-y-2 text-xs font-mono text-slate-400 mb-4">
                          <div className="flex justify-between border-b border-slate-950 pb-1">
                            <span>Gravedad:</span>
                            <span className="text-slate-200">{p.gravity} m/s²</span>
                          </div>
                          <div className="flex justify-between border-b border-slate-950 pb-1">
                            <span>Densidad:</span>
                            <span className="text-slate-200">{p.density} g/cm³</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Radio:</span>
                            <span className="text-slate-200">{p.meanRadius ? p.meanRadius.toLocaleString() : 'N/D'} km</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mx-5 mb-5 p-3 rounded-xl bg-emerald-950/20 border border-emerald-900/30 text-[11px] text-slate-300 font-light leading-relaxed">
                      <strong className="text-emerald-400 font-medium block mb-0.5">💡 ¿Sabías que?</strong>
                      {planetaLocal.curiosidad}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECCIÓN 4: CURIOSIDADES / MISTERIOS */}
      <section id="misterios" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-slate-900">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-400 mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21l8.982-5.63M9.813 15.904L14.5 13.5m-4.687 2.404L3 11.25m14.5 2.25l4.5 2.25m-4.5-2.25L14.5 7.5m0 6v-6M14.5 7.5L21 3M14.5 7.5L9.813 15.904M5.25 16.5A2.25 2.25 0 013 14.25v-4.5A2.25 2.25 0 015.25 7.5h13.5A2.25 2.25 0 0121 9.75v4.5a2.25 2.25 0 01-2.25 2.25H5.25z" /></svg>
              <span className="text-xs font-bold uppercase tracking-wider">Fenómenos Avanzados</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">Misterios del Espacio Profundo</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MISTERIOS_COSMICOS.map((misterio, idx) => (
            <div key={idx} className="relative rounded-2xl overflow-hidden min-h-[340px] group flex flex-col justify-end p-6 border border-slate-900 hover:border-amber-500/30 transition-all shadow-xl">
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img 
                  src={misterio.imagen} 
                  alt={misterio.titulo} 
                  onError={manejarErrorImagen}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent"></div>
              </div>
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400 px-2 py-0.5 bg-amber-950/40 rounded border border-amber-900/40 backdrop-blur-sm inline-block">{misterio.subtitulo}</span>
                <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-amber-400 transition-colors">{misterio.titulo}</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">{misterio.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN 5: SPACEX (API 3) */}
      <section id="spacex" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-slate-900">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-purple-400 mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12.75 19.5v-.75a7.5 7.5 0 00-7.5-7.5H4.5m0-3h.75m0-3h3.75m3.75 0h.75m3 0h3.75M6 9h.008v.008H6V9zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.008v.008H6v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM6 18.75h.008v.008H6v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
              <span className="text-xs font-bold uppercase tracking-wider">Logística Comercial</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">Manifiestos de Lanzamiento</h2>
          </div>
        </div>

        {loadingSpaceX ? (
          <div className="flex justify-center py-16 text-sm font-mono text-purple-500 animate-pulse">Leyendo telemetría...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.isArray(cohetes) && cohetes.map((mision, idx) => (
              <div key={idx} className="bg-slate-900/20 p-6 rounded-2xl border border-slate-900 flex flex-col justify-between min-h-[220px] hover:border-purple-500/20 transition-all group">
                <div>
                  <div className="text-[10px] font-mono text-purple-400 tracking-wider mb-2">MISIÓN SECUENCIAL #{mision.flight_number}</div>
                  <h3 className="text-base font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">{mision.name}</h3>
                  <p className="text-xs text-slate-400 font-light line-clamp-3 leading-relaxed">{mision.details ? mision.details : "Especificaciones técnicas de carga útil reservadas."}</p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-950 p-2.5 rounded-xl border border-slate-900 justify-center">
                  <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                  <span>{mision.date_utc ? new Date(mision.date_utc).toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' }) : 'Próximamente'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* FOOTER CORPORATIVO MULTINIVEL PREMIUM */}
      <footer className="border-t border-slate-900 bg-slate-950 pt-16 pb-12 px-6 md:px-12 text-sm text-slate-400">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-semibold text-white text-lg">
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.31m7.12 3.48a14.99 14.99 0 01-7.12 3.48m0 0A15.01 15.01 0 013 4.71a14.99 14.99 0 016.63 3.6m0 6.48v4.8M9.63 14.86a6 6 0 01-5.84-7.38h4.8" /></svg>
              <span>CosmosHub Core</span>
            </div>
            <p className="text-xs text-slate-500 font-light leading-relaxed">Consola unificada para la monitorización de datos celestes y telemetría de agencias públicas con escudos de redundancia integrados.</p>
          </div>
          <div>
            <h4 className="text-white font-medium text-xs uppercase tracking-wider mb-4">Fuentes de Datos (APIs)</h4>
            <ul className="space-y-2 text-xs font-light text-slate-500">
              <li>NASA Open APIs (APOD)</li>
              <li>The Solar System OpenData</li>
              <li>r/SpaceX Open Source API</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium text-xs uppercase tracking-wider mb-4">Infraestructura</h4>
            <ul className="space-y-2 text-xs font-mono text-slate-600">
              <li>• React 18 Engine</li>
              <li>• Tailwind CSS v4.0</li>
              <li>• Fail-Safe Image Handlers</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium text-xs uppercase tracking-wider mb-4">Diagnóstico de Escudos</h4>
            <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-900 space-y-2 text-xs font-mono">
              <div className="flex justify-between"><span>NASA Cache:</span><span className="text-emerald-400">Protegido</span></div>
              <div className="flex justify-between"><span>Solar Assets:</span><span className="text-emerald-400">Protegido</span></div>
              <div className="flex justify-between"><span>Image Shielder:</span><span className="text-emerald-400">Activo (No-Broken)</span></div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-900 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-600 font-mono">
          <p>© 2026 CosmosHub Inc. Todos los derechos reservados.</p>
          <p className="bg-gradient-to-r from-blue-500 via-emerald-500 to-purple-500 bg-clip-text text-transparent font-medium">Desarrollado por Alvaro Arhuis Cachuan</p>
        </div>
      </footer>
    </div>
  );
}

export default App;