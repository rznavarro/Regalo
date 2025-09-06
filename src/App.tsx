import React from 'react';
import { ArrowRight, Download, FileText, X } from 'lucide-react';

function App() {
  const [showAutomations, setShowAutomations] = React.useState(false);

  const handleCTAClick = () => {
    setShowAutomations(true);
  };

  const automations = [
    {
      id: 1,
      name: "Auto Add New Calendly Bookings to Google Sheets",
      description: "Automatically sync Calendly appointments to Google Sheets for better organization",
      category: "Scheduling",
      data: `{"meta":{"instanceId":"2000c64071c20843606b95c63795bb0797c41036047055a6586498e855b96efc"},"nodes":[{"id":"f99e1679-71a7-44f9-bdd5-948b9f25603d","name":"Setup Instructions","type":"n8n-nodes-base.stickyNote","position":[0,0],"parameters":{"width":280,"height":220,"content":"📅 **SETUP REQUIRED:**\\n\\n1. **Create Google Sheet:**\\n   - Headers: Name | Email | Phone | Event Type\\n   - Date | Time | Status | Meeting Link | Notes\\n   - Replace YOUR_GOOGLE_SHEET_ID below\\n\\n2. **Calendly Webhook:**\\n   - Calendly Account → Integrations → Webhooks\\n   - Add webhook URL from node below\\n   - Select: invitee.created event\\n\\n3. **Google Sheets OAuth:**\\n   - Connect Google account credentials\\n\\n🎯 Auto-logs all new bookings with details!"},"typeVersion":1}]}`
    },
    {
      id: 2,
      name: "Auto Generate Platform-Specific Marketing Content",
      description: "Create tailored marketing content for Facebook, Instagram, Twitter using GPT-4",
      category: "Marketing",
      data: `{"id":"9wHCw6CrpD1hr2jR","meta":{"instanceId":"0dce4a8577fc7818af4d5063da85aecc2e78c224380b158fcc7b79f366de29cf","templateCredsSetupCompleted":true},"name":"Social Media Marketing Content Generation","tags":[{"id":"uQd7FWi0SXP9QXfs","name":"ConceptRecall","createdAt":"2025-08-22T10:41:32.059Z","updatedAt":"2025-08-22T10:41:32.059Z"}]}`
    },
    {
      id: 3,
      name: "Automate Dental Appointments with AI Assistant",
      description: "Complete dental appointment booking system with Google Calendar integration",
      category: "Healthcare",
      data: `{"id":"SAqkCDqXBdN0UN0F","meta":{"instanceId":"a419abc01bb0423bd41f1b0c0b1dc4e0a3c69d0074efa38bd450d30bc82d13ad","templateCredsSetupCompleted":true},"name":"Dental Clinic Receptionist","tags":[]}`
    },
    {
      id: 4,
      name: "Automated Patient Response System",
      description: "Smart lead welcomer for dental clinics with GPT-3.5 and Google Sheets",
      category: "Healthcare",
      data: `{"id":"Lv9oRZsJbywQxyXP","meta":{"instanceId":"9f809bfc8e0071859d9ccaa58634646aca57d10a441308f02247b17f59745849","templateCredsSetupCompleted":true},"name":"Smart Lead Welcomer (Dental)","tags":[]}`
    },
    {
      id: 5,
      name: "Automate Gmail Tasks with Gemini AI Assistant",
      description: "Intelligent Gmail management with contact organization and automated responses",
      category: "Productivity",
      data: `{"id":"dCoGIILwTYxSwiHV","meta":{"instanceId":"061ca141d020a6e1355b8c7fe05f92a699e37e92079ad2e150a506ee8bbe9e11"},"name":"Gmail Agent","tags":[]}`
    }
  ];

  const downloadAutomation = (automation) => {
    const blob = new Blob([automation.data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${automation.name.toLowerCase().replace(/\s+/g, '-')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Scheduling': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      'Marketing': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      'Healthcare': 'bg-green-500/20 text-green-300 border-green-500/30',
      'Productivity': 'bg-orange-500/20 text-orange-300 border-orange-500/30'
    };
    return colors[category] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';
  };

  return (
    <div className="min-h-screen vortexia-gradient">
      {/* Header Fijo */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-black/70 border-b border-gray-800/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo y Nombre */}
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold font-sans tracking-wider text-white">
                VORTEXIA
              </div>
            </div>
            
            {/* Tagline */}
            <div className="hidden md:block text-sm font-sans text-gray-300 text-spacing-luxury">
              Sistemas de Automatización
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 sm:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-8 line-height-heading text-spacing-luxury">
            Automatización de Élite para{' '}
            <em className="font-serif italic" style={{color: 'var(--vortexia-accent-bright)'}}>Líderes Inmobiliarios</em>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto line-height-reading font-sans">
            Un sistema propietario de n8n diseñado para escalar operaciones, optimizar la toma de decisiones y elevar la experiencia de cliente.
          </p>
          
          <button 
            onClick={handleCTAClick}
            className="cta-button inline-flex items-center px-8 py-4 text-lg font-semibold bg-transparent border-2 rounded-lg font-sans tracking-wide"
            style={{
              borderColor: 'var(--vortexia-accent)',
              color: 'var(--vortexia-accent)'
            }}
          >
            RECIBIR REGALO
            <ArrowRight className="ml-2 h-5 w-5 arrow-icon" />
          </button>
        </div>
      </section>

      {/* Ventajas Estratégicas */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-16 text-spacing-luxury">
            Ventajas Estratégicas
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="card-hover bg-gray-900/50 border border-gray-700 rounded-xl p-8 text-center">
              <h3 className="text-xl font-bold mb-4 font-sans">Optimización del Tiempo Directivo</h3>
              <p className="text-gray-400 line-height-reading">
                Recupera horas estratégicas automatizando la gestión operativa y el seguimiento de KPIs.
              </p>
            </div>

            {/* Card 2 */}
            <div className="card-hover bg-gray-900/50 border border-gray-700 rounded-xl p-8 text-center">
              <h3 className="text-xl font-bold mb-4 font-sans">Crecimiento Predecible</h3>
              <p className="text-gray-400 line-height-reading">
                Implementa un sistema que nutre y convierte leads de alto valor de forma consistente y escalable.
              </p>
            </div>

            {/* Card 3 */}
            <div className="card-hover bg-gray-900/50 border border-gray-700 rounded-xl p-8 text-center">
              <h3 className="text-xl font-bold mb-4 font-sans">Experiencia de Cliente Premium</h3>
              <p className="text-gray-400 line-height-reading">
                Ofrece comunicación instantánea y personalizada que refleja la exclusividad de tu marca.
              </p>
            </div>

            {/* Card 4 */}
            <div className="card-hover bg-gray-900/50 border border-gray-700 rounded-xl p-8 text-center">
              <h3 className="text-xl font-bold mb-4 font-sans">Inteligencia de Negocio</h3>
              <p className="text-gray-400 line-height-reading">
                Accede a dashboards con data en tiempo real para una toma de decisiones ágil y fundamentada.
              </p>
            </div>

            {/* Card 5 */}
            <div className="card-hover bg-gray-900/50 border border-gray-700 rounded-xl p-8 text-center">
              <h3 className="text-xl font-bold mb-4 font-sans">Reducción de Riesgos</h3>
              <p className="text-gray-400 line-height-reading">
                Minimiza errores humanos en procesos críticos y asegura la consistencia en todas las operaciones.
              </p>
            </div>

            {/* Card 6 */}
            <div className="card-hover bg-gray-900/50 border border-gray-700 rounded-xl p-8 text-center">
              <h3 className="text-xl font-bold mb-4 font-sans">Integración de Ecosistema</h3>
              <p className="text-gray-400 line-height-reading">
                Unifica tus plataformas (CRM, portales, marketing) en un flujo de trabajo centralizado y eficiente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Perfil CEO */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full avatar-border" style={{backgroundColor: 'var(--vortexia-accent)'}}>
              <span className="text-2xl font-bold text-black font-sans">JN</span>
            </div>
          </div>
          
          <blockquote className="text-2xl md:text-3xl font-serif italic mb-8 text-gray-200 line-height-reading">
            "Este no es un simple set de herramientas, es el núcleo de un sistema operativo para empresas inmobiliarias que aspiran al liderazgo del mercado."
          </blockquote>
          
          <div>
            <div className="text-xl font-bold mb-1 font-sans" style={{color: 'var(--vortexia-accent-bright)'}}>Joaquín Navarro</div>
            <div className="text-gray-400 font-sans">CEO, Vortexia</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 sm:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500 font-sans">
            © 2024 Vortexia. Sistemas de Automatización de Alto Rendimiento.
          </p>
        </div>
      </footer>

      {/* Automations Modal */}
      {showAutomations && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden border border-gray-700">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-700">
              <div>
                <h2 className="text-2xl font-bold font-serif mb-2" style={{color: 'var(--vortexia-accent-bright)'}}>
                  Automatizaciones Premium
                </h2>
                <p className="text-gray-400 font-sans">
                  Descarga las automatizaciones más avanzadas para tu negocio
                </p>
              </div>
              <button
                onClick={() => setShowAutomations(false)}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <X className="h-6 w-6 text-gray-400" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="grid md:grid-cols-2 gap-6">
                {automations.map((automation) => (
                  <div
                    key={automation.id}
                    className="bg-gray-800/50 border border-gray-600 rounded-xl p-6 hover:border-gray-500 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-gray-700 rounded-lg">
                          <FileText className="h-5 w-5" style={{color: 'var(--vortexia-accent)'}} />
                        </div>
                        <div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(automation.category)}`}>
                            {automation.category}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold mb-3 font-sans text-white line-height-heading">
                      {automation.name}
                    </h3>
                    
                    <p className="text-gray-400 mb-6 line-height-reading font-sans text-sm">
                      {automation.description}
                    </p>
                    
                    <button
                      onClick={() => downloadAutomation(automation)}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-transparent border-2 rounded-lg font-sans font-semibold transition-all duration-300 hover:transform hover:translateY(-1px)"
                      style={{
                        borderColor: 'var(--vortexia-accent)',
                        color: 'var(--vortexia-accent)'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = 'var(--vortexia-accent-bright)';
                        e.target.style.color = '#000';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = 'transparent';
                        e.target.style.color = 'var(--vortexia-accent)';
                      }}
                    >
                      <Download className="h-4 w-4" />
                      <span>Descargar JSON</span>
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-6 bg-gray-800/30 rounded-xl border border-gray-600">
                <h4 className="text-lg font-bold mb-3 font-sans" style={{color: 'var(--vortexia-accent-bright)'}}>
                  Instrucciones de Uso
                </h4>
                <div className="space-y-2 text-sm text-gray-300 font-sans">
                  <p>• Descarga los archivos JSON de las automatizaciones que necesites</p>
                  <p>• Importa los archivos en tu instancia de n8n</p>
                  <p>• Configura las credenciales necesarias (APIs, OAuth, etc.)</p>
                  <p>• Personaliza los workflows según tus necesidades específicas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;