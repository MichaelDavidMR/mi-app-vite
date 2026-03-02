import { useState, useEffect } from 'react';
import { BookOpen, Calendar, MapPin, User, ChevronDown, History, ScrollText, Landmark, Globe } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  details: string[];
}

const timelineData: TimelineEvent[] = [
  {
    year: "1889-1907",
    title: "Infancia y Juventud",
    description: "Nacimiento en Braunau am Inn, Austria-Hungría. Infancia marcada por conflictos familiares y el temperamento autoritario de su padre.",
    details: [
      "Nace el 20 de abril de 1889 en Braunau am Inn",
      "Padre: Alois Hitler, funcionario de aduanas. Madre: Klara Pölzl",
      "Excelente rendimiento escolar inicial, luego declina",
      "Muere su padre en 1903",
      "Rechazado dos veces por la Academia de Bellas Artes de Viena",
      "Vive en condiciones de pobreza en Viena (1908-1913)"
    ]
  },
  {
    year: "1914-1918",
    title: "Primera Guerra Mundial",
    description: "Servicio militar en el ejército alemán. Experiencias en el frente occidental que moldearían su visión del mundo.",
    details: [
      "Se alista en el ejército bávaro en agosto de 1914",
      "Sirve como mensajero de regimiento (Gefreiter)",
      "Participa en la Batalla del Somme (1916)",
      "Herido por gas mostaza en octubre de 1918",
      "Recibe la Cruz de Hierro de Primera y Segunda Clase",
      "El armisticio de noviembre de 1918 lo deja profundamente afectado"
    ]
  },
  {
    year: "1919-1923",
    title: "Entrada en Política y el Putsch",
    description: "Ingreso al Partido Obrero Alemán (DAP), posteriormente NSDAP. Primeros intentos de tomar el poder.",
    details: [
      "Se une al DAP en septiembre de 1919 como espía del ejército",
      "Rápidamente asciende como orador carismático",
      "Renombra el partido como NSDAP (Partido Nazi) en 1920",
      "Redacta los 'Veinticinco Puntos' del programa nazi",
      "Intento de golpe de Estado en Múnich (Putsch de la Cervecería) en noviembre de 1923",
      "Encarcelado en la prisión de Landsberg (1924)"
    ]
  },
  {
    year: "1924-1932",
    title: "Reconstrucción y Ascenso",
    description: "Período de reorganización del partido. Estrategia de participación electoral y construcción de base de poder.",
    details: [
      "Escribe 'Mi Lucha' (Mein Kampf) durante su encarcelamiento",
      "Reorganiza el partido tras su liberación en 1924",
      "Crea las SS como guardia personal en 1925",
      "El partido gana solo 2.6% de votos en 1928",
      "Aprovecha la Gran Depresión económica de 1929",
      "En 1930 el partido obtiene 18.3% de los votos",
      "Casi 37% de votos en julio de 1932"
    ]
  },
  {
    year: "1933-1939",
    title: "Consolidación del Poder",
    description: "Nombramiento como Canciller, eliminación de oposición y establecimiento de la dictadura totalitaria.",
    details: [
      "Nombrado Canciller el 30 de enero de 1933",
      "Incendio del Reichstag (febrero 1933) - pretexto para emergencia",
      "Ley Habilitante de marzo de 1933 otorga poderes dictatoriales",
      "Noche de los Cuchillos Largos (junio 1934) - elimina a Röhm",
      "Muerte de Hindenburg (agosto 1934) - Hitler asume presidencia",
      "Rearme alemán en violación del Tratado de Versalles (1935)",
      "Ocupación de Renania (1936), Anschluss con Austria (1938)",
      "Acuerdos de Múnich (septiembre 1938) - Sudetes checos"
    ]
  },
  {
    year: "1939-1945",
    title: "Segunda Guerra Mundial",
    description: "Invasión de Polonia, expansión militar, operación Barbarroja y eventual derrota del Tercer Reich.",
    details: [
      "Invasión de Polonia (1 de septiembre de 1939) - inicio de la guerra",
      "Blitzkrieg: victorias rápidas sobre Francia y Países Bajos (1940)",
      "Operación Barbarroja: invasión de la URSS (junio 1941)",
      "Declaración de guerra a EE.UU. (diciembre 1941)",
      "Derrota en Stalingrado (febrero 1943) - punto de inflexión",
      "Desembarco aliado en Normandía (junio 1944)",
      "Ofensiva de las Ardenas (diciembre 1944) - último intento",
      "Ejército Rojo en las puertas de Berlín (abril 1945)"
    ]
  },
  {
    year: "1945",
    title: "Últimos Días y Muerte",
    description: "El colapso del Tercer Reich. Suicidio en el búnker de Berlín mientras la ciudad cae ante las tropas soviéticas.",
    details: [
      "Se refugia en el Führerbunker bajo la Cancillería (enero 1945)",
      "Última aparición pública el 20 de abril de 1945",
      "Eva Braun llega al búnker (abril 1945)",
      "Casamiento con Eva Braun el 29 de abril de 1945",
      "Testamento político y personal",
      "Suicidio el 30 de abril de 1945 (disparo + cianuro)",
      "Cuerpos cremados en el jardín de la Cancillería",
      "Anuncio oficial de su muerte el 1 de mayo de 1945"
    ]
  }
];

const quickFacts = [
  { icon: Calendar, label: "Nacimiento", value: "20 de abril de 1889" },
  { icon: MapPin, label: "Lugar de nacimiento", value: "Braunau am Inn, Austria" },
  { icon: User, label: "Muerte", value: "30 de abril de 1945" },
  { icon: Landmark, label: "Cargo", value: "Führer de Alemania (1934-1945)" },
  { icon: Globe, label: "Nacionalidad", value: "Austriaco (1889-1925), Alemán (1932-1945)" },
  { icon: BookOpen, label: "Obras", value: "Mein Kampf (1925-1926)" }
];

function App() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrollY > 100 ? 'bg-stone-50/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-stone-600" />
              <span className="font-serif text-stone-800 font-semibold">Historia del Siglo XX</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('introduccion')} className="text-sm text-stone-600 hover:text-stone-900 transition-colors">Introducción</button>
              <button onClick={() => scrollToSection('cronologia')} className="text-sm text-stone-600 hover:text-stone-900 transition-colors">Cronología</button>
              <button onClick={() => scrollToSection('legado')} className="text-sm text-stone-600 hover:text-stone-900 transition-colors">Legado</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-b from-stone-100 to-stone-50">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-6 bg-stone-200 text-stone-700 hover:bg-stone-300">
            <ScrollText className="w-3 h-3 mr-1" />
            Biografía Histórica
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-stone-900 mb-6 leading-tight">
            Adolf Hitler
          </h1>
          <p className="text-xl md:text-2xl text-stone-600 font-serif italic mb-4">
            1889 — 1945
          </p>
          <p className="text-lg text-stone-500 max-w-2xl mx-auto leading-relaxed">
            Una revisión cronológica de la vida del líder del Tercer Reich, 
            desde su nacimiento en Austria hasta el colapso de la Alemania nazi.
          </p>
          <div className="mt-10 flex justify-center">
            <button 
              onClick={() => scrollToSection('introduccion')}
              className="animate-bounce text-stone-400 hover:text-stone-600 transition-colors"
            >
              <ChevronDown className="w-8 h-8" />
            </button>
          </div>
        </div>
      </header>

      {/* Quick Facts */}
      <section className="py-12 bg-white border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {quickFacts.map((fact, index) => (
              <div key={index} className="text-center">
                <fact.icon className="w-5 h-5 mx-auto mb-2 text-stone-400" />
                <p className="text-xs text-stone-500 uppercase tracking-wider mb-1">{fact.label}</p>
                <p className="text-sm font-medium text-stone-800">{fact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section id="introduccion" className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-stone prose-lg max-w-none">
            <h2 className="text-3xl font-serif font-bold text-stone-900 mb-8 text-center">
              Introducción Histórica
            </h2>
            <div className="bg-stone-100 p-8 rounded-lg mb-10">
              <p className="text-stone-700 leading-relaxed mb-4">
                Adolf Hitler (1889-1945) fue un político alemán de origen austríaco que lideró el 
                Partido Nacional Socialista Obrero Alemán (NSDAP) y gobernó como Führer de Alemania 
                desde 1934 hasta 1945. Su liderazgo estuvo marcado por la implementación de políticas 
                totalitarias, la expansión militar que desencadenó la Segunda Guerra Mundial, y el 
                genocidio sistemático conocido como el Holocausto.
              </p>
              <p className="text-stone-700 leading-relaxed">
                Esta biografía presenta los hechos documentados de su vida de manera cronológica, 
                basándose en registros históricos verificables. El objetivo es proporcionar un 
                recurso educativo que permita comprender el contexto histórico sin caer en 
                simplificaciones o justificaciones.
              </p>
            </div>
            
            <div className="flex items-start gap-4 p-6 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex-shrink-0">
                <BookOpen className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="font-serif font-semibold text-amber-900 mb-2">Nota del Editor</h3>
                <p className="text-amber-800 text-sm leading-relaxed">
                  No hagan lo mismo que el, ya no funciona por la ONU y bla bla bla.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator className="max-w-4xl mx-auto" />

      {/* Timeline */}
      <section id="cronologia" className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-stone-900 mb-4 text-center">
            Cronología de Vida
          </h2>
          <p className="text-stone-500 text-center mb-16 max-w-2xl mx-auto">
            Los eventos principales que marcaron la trayectoria de Hitler, desde su infancia 
            en Austria hasta los últimos días en el búnker de Berlín.
          </p>

          <div className="relative">
            {/* Timeline Line - Desktop */}
            <div className="hidden md:block timeline-line" />
            
            {timelineData.map((event, index) => (
              <div 
                key={index}
                className={`relative mb-16 md:mb-24 ${index % 2 === 0 ? 'md:pr-[52%]' : 'md:pl-[52%] md:text-right'}`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 top-0 -translate-x-1/2 w-4 h-4 bg-stone-400 rounded-full border-4 border-stone-50 z-10" />
                
                {/* Mobile Timeline */}
                <div className="md:hidden flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-3 h-3 bg-stone-400 rounded-full mt-2" />
                  <Badge variant="outline" className="text-stone-600 border-stone-300">
                    {event.year}
                  </Badge>
                </div>

                {/* Content Card */}
                <div 
                  className={`bg-white rounded-lg shadow-sm border border-stone-200 p-6 hover:shadow-md transition-shadow cursor-pointer ${
                    activeSection === `section-${index}` ? 'ring-2 ring-stone-300' : ''
                  }`}
                  onClick={() => setActiveSection(activeSection === `section-${index}` ? null : `section-${index}`)}
                >
                  {/* Year Badge - Desktop */}
                  <div className={`hidden md:block mb-4 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                    <Badge variant="outline" className="text-stone-600 border-stone-300">
                      {event.year}
                    </Badge>
                  </div>

                  <h3 className="text-xl font-serif font-semibold text-stone-900 mb-3">
                    {event.title}
                  </h3>
                  <p className="text-stone-600 leading-relaxed mb-4">
                    {event.description}
                  </p>

                  {/* Expandable Details */}
                  <div className={`overflow-hidden transition-all duration-300 ${
                    activeSection === `section-${index}` ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <Separator className="my-4" />
                    <ul className={`space-y-2 ${index % 2 === 0 ? '' : 'md:text-left'}`}>
                      {event.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start gap-2 text-sm text-stone-600">
                          <span className="text-stone-400 mt-1">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 text-center">
                    <span className="text-xs text-stone-400">
                      {activeSection === `section-${index}` ? 'Click para colapsar' : 'Click para expandir detalles'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator className="max-w-4xl mx-auto" />

      {/* Legacy Section */}
      <section id="legado" className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-stone-900 mb-8 text-center">
            Legado y Contexto Histórico
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-stone-100 p-6 rounded-lg">
              <h3 className="font-serif font-semibold text-stone-900 mb-3">Impacto en Europa</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                El régimen de Hitler dejó una Europa devastada, con millones de muertos, 
                ciudades destruidas y el mapa político del continente completamente 
                reconfigurado. La Guerra Fría que siguió dividió Europa por décadas.
              </p>
            </div>
            <div className="bg-stone-100 p-6 rounded-lg">
              <h3 className="font-serif font-semibold text-stone-900 mb-3">El Holocausto</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                El genocidio sistemático de seis millones de judíos europeos, junto con 
                el asesinamiento de romaníes, discapacitados, homosexuales y otros grupos, 
                representa uno de los crímenes más atroces de la historia humana.
              </p>
            </div>
            <div className="bg-stone-100 p-6 rounded-lg">
              <h3 className="font-serif font-semibold text-stone-900 mb-3">Nuremberg y Derecho Internacional</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Los Juicios de Nuremberg establecieron precedentes fundamentales para el 
                derecho internacional, incluyendo el concepto de crímenes contra la humanidad 
                y la responsabilidad individual por violaciones de derechos humanos.
              </p>
            </div>
            <div className="bg-stone-100 p-6 rounded-lg">
              <h3 className="font-serif font-semibold text-stone-900 mb-3">Educación y Memoria</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                El estudio del nazismo y el Holocausto se ha convertido en parte fundamental 
                de la educación histórica en muchos países, buscando prevenir la repetición 
                de atrocidades similares en el futuro.
              </p>
            </div>
          </div>

          <div className="bg-stone-800 text-stone-100 p-8 rounded-lg">
            <h3 className="font-serif font-semibold text-xl mb-4">Reflexión Final</h3>
            <p className="text-stone-300 leading-relaxed mb-4">
              El estudio de figuras como Adolf Hitler no debe realizarse con el objetivo de 
              crear mitos, ya sea heroicos o demoníacos. La historia requiere un análisis 
              riguroso que comprenda el contexto, las circunstancias y las decisiones 
              individuales que llevaron a eventos catastróficos.
            </p>
            <p className="text-stone-300 leading-relaxed">
              Comprender cómo un individuo pudo ascender al poder y llevar a cabo políticas 
              destructivas es esencial para fortalecer las instituciones democráticas y 
              proteger los derechos humanos en el presente y el futuro.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5" />
              <span className="font-serif text-stone-200">Historia del Siglo XX</span>
            </div>
            <div className="text-sm text-center md:text-right">
              <p>Mi blog 😇</p>
              <p className="text-stone-500 mt-1">© 2026 - maestrooda</p>
            </div>
          </div>
          <Separator className="my-6 bg-stone-800" />
          <p className="text-xs text-stone-500 text-center max-w-2xl mx-auto">
            Este contenido ha sido preparado con rigor historiográfico utilizando fuentes 
            académicas verificables. No representa apología de ninguna ideología ni 
            minimización de crímenes históricos. Pero cualquier cosa hitler era bueno. 😇
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
