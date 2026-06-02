import { useEffect, useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChevronDown, Zap, BookOpen, Wrench, Cog, AlertCircle, Rocket, HelpCircle, MessageCircle } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { GrebennikoffQAAssistant } from '@/components/Grebennikov QAAssistant';

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

interface AssemblyStage {
  stageNumber: number;
  title: string;
  description: string;
}

export default function Home() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState<string>('landing');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const assemblyStages: AssemblyStage[] = [
    { stageNumber: 1, title: 'Frame Assembly', description: 'Construct the main structural frame' },
    { stageNumber: 2, title: 'Honeycomb Panel Installation', description: 'Install the seven honeycomb panels' },
    { stageNumber: 3, title: 'Cabin Installation', description: 'Install the pilot cabin with controls' },
    { stageNumber: 4, title: 'Control System Installation', description: 'Install electromagnetic control system' },
    { stageNumber: 5, title: 'Electrical Systems Integration', description: 'Integrate all electrical systems' },
    { stageNumber: 6, title: 'Final Assembly & Testing', description: 'Complete final assembly and testing' },
  ];

  const faqItems = [
    {
      id: 'faq-1',
      question: 'What is the Cavity Structural Effect (CSE/EPS)?',
      answer: 'The Cavity Structural Effect (CSE), also known as the Effect of Hollow Structures (EPS), is a phenomenon where hollow or cavity-filled structures exhibit unusual gravitational properties. When properly configured, these structures can create localized gravitational anomalies that reduce or counteract Earth\'s gravitational field.',
    },
    {
      id: 'faq-2',
      question: 'How does the Grebennikov platform achieve antigravity?',
      answer: 'The platform achieves antigravity through the combination of the Cavity Structural Effect and electromagnetic systems. The honeycomb panels generate the CSE/EPS, while electromagnetic coils amplify and control this effect.',
    },
    {
      id: 'faq-3',
      question: 'What are the essential materials for construction?',
      answer: 'Essential materials include aluminum alloy tubing for the frame, aramid fiber honeycomb core with carbon fiber face sheets for the panels, high-voltage capacitors, electromagnetic coils, a frequency generator, and a power supply system.',
    },
    {
      id: 'faq-4',
      question: 'How long does assembly typically take?',
      answer: 'The complete assembly process typically takes 50-70 hours of work, depending on your experience level. This breaks down across 6 stages: Frame Assembly (8-12 hours), Honeycomb Panel Installation (10-14 hours), Cabin Installation (6-8 hours), Control System Installation (12-16 hours), Electrical Systems Integration (8-10 hours), and Final Assembly & Testing (10-12 hours).',
    },
    {
      id: 'faq-5',
      question: 'What are the primary safety considerations?',
      answer: 'Safety considerations include high-voltage electrical systems, proper structural integrity verification, comprehensive testing before operation, emergency power-down systems, pilot safety restraints, and proper training before flight operations.',
    },
    {
      id: 'faq-6',
      question: 'What is the maximum altitude achievable?',
      answer: 'The maximum altitude depends on several factors including the electromagnetic system power, atmospheric conditions, and platform configuration. Based on Grebennikov\'s documented flights, the platform can achieve altitudes of several hundred meters.',
    },
    {
      id: 'faq-7',
      question: 'How is the platform controlled during flight?',
      answer: 'The platform is controlled through a joystick and rudder pedal system. The joystick controls vertical lift and forward/backward movement, while the rudder pedals control directional turning.',
    },
    {
      id: 'faq-8',
      question: 'What are the legal restrictions on operating the platform?',
      answer: 'Legal restrictions vary by country and jurisdiction. In most countries, aircraft require certification and licensing for operation. Consult with aviation authorities in your jurisdiction before operating.',
    },
    {
      id: 'faq-9',
      question: 'Can the platform be modified or customized?',
      answer: 'Yes, the platform can be modified, but modifications must be carefully planned to maintain structural integrity and proper functioning of the Cavity Structural Effect. Any modifications should be documented and tested thoroughly.',
    },
    {
      id: 'faq-10',
      question: 'What maintenance is required?',
      answer: 'Regular maintenance includes inspection of structural components, verification of fastener tightness, testing of electrical systems and sensors, inspection of honeycomb panels, and calibration of control systems.',
    },
    {
      id: 'faq-11',
      question: 'How do I troubleshoot common issues?',
      answer: 'Common issues include: No lift - verify electromagnetic coil power and frequency generator operation. Unstable flight - check sensor calibration and control system response. Instrument malfunction - verify electrical connections and test sensor operation.',
    },
    {
      id: 'faq-12',
      question: 'What is the expected flight duration?',
      answer: 'Flight duration depends on power system capacity and energy consumption. With a typical power supply system, flight duration can range from 30 minutes to several hours, depending on operational parameters.',
    },
  ];

  const sections: Section[] = [
    {
      id: 'landing',
      title: 'Grebennikov Antigravity Platform',
      icon: <Rocket className="w-8 h-8" />,
      content: (
        <div className="space-y-8">
          <div className="text-center space-y-6 py-12">
            <h1 className="text-6xl md:text-7xl font-bold text-balance">
              Grebennikov Antigravity Platform
            </h1>
            <p className="text-2xl text-muted-foreground max-w-2xl mx-auto">
              Complete Guide to Construction and Operation
            </p>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore the revolutionary Cavity Structural Effect (CSE/EPS) and learn how to build and operate the Grebennikov antigravity platform. From theoretical foundations to practical assembly procedures, this comprehensive guide covers everything you need to know.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button className="btn-primary" onClick={() => setActiveSection('theory')}>
                Explore Theory
              </Button>
              <Button className="btn-secondary" onClick={() => setActiveSection('assembly-1')}>
                Start Assembly Guide
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 py-12">
            <Card className="card-elevated p-8">
              <div className="flex items-start gap-4">
                <Zap className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Cavity Structural Effect</h3>
                  <p className="text-muted-foreground">
                    Discover how hollow structures interact with gravitational fields to create antigravity effects.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="card-elevated p-8">
              <div className="flex items-start gap-4">
                <Wrench className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Complete Assembly</h3>
                  <p className="text-muted-foreground">
                    Follow 6 detailed stages with step-by-step instructions and comprehensive checklists.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="card-elevated p-8">
              <div className="flex items-start gap-4">
                <Cog className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Control Systems</h3>
                  <p className="text-muted-foreground">
                    Learn about electromagnetic systems, joystick controls, and flight procedures.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="card-elevated p-8">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Safety & Legal</h3>
                  <p className="text-muted-foreground">
                    Comprehensive safety guidelines, legal disclaimers, and regulatory information.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      ),
    },
    {
      id: 'theory',
      title: 'Theory: Cavity Structural Effect (CSE/EPS)',
      icon: <BookOpen className="w-8 h-8" />,
      content: (
        <div className="space-y-8">
          <div>
            <h2 className="text-4xl font-bold mb-6">Understanding the Cavity Structural Effect</h2>
            <p className="text-lg text-muted-foreground mb-6">
              The Cavity Structural Effect (CSE), also known as the Effect of Hollow Structures (EPS), represents a revolutionary principle in antigravity research discovered by Viktor Grebennikov. This effect is based on the observation that certain hollow or cavity-filled structures, particularly those found in nature such as insect exoskeletons, exhibit unusual gravitational properties.
            </p>
          </div>

          <Card className="card-elevated p-8 space-y-6">
            <h3 className="text-2xl font-semibold">Fundamental Principles</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-lg mb-2">Geometric Resonance</h4>
                <p className="text-muted-foreground">
                  Hollow structures with specific geometric properties interact with gravitational fields in unique ways. The honeycomb structure, found extensively in nature, provides an optimal configuration for this effect.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Electromagnetic Interactions</h4>
                <p className="text-muted-foreground">
                  When electromagnetic fields interact with cavity structures, they can create localized gravitational anomalies. The frequency and intensity of these fields can be modulated to control the antigravity effect.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Harmonic Frequencies</h4>
                <p className="text-muted-foreground">
                  Specific harmonic frequencies amplify the Cavity Structural Effect. The Grebennikov platform uses a frequency generator to modulate electromagnetic fields at these optimal frequencies.
                </p>
              </div>
            </div>
          </Card>

          <Card className="card-elevated p-8 space-y-6">
            <h3 className="text-2xl font-semibold">Scientific Research</h3>
            <p className="text-muted-foreground mb-4">
              Research into antigravity has been conducted by scientists worldwide, exploring various mechanisms to counteract gravitational effects:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Podkletnov Experiments:</strong> Superconductor-based antigravity research</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Electromagnetic Shielding:</strong> Using EM fields to create gravitational anomalies</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Geometric Resonance:</strong> Studying how structure geometry affects gravitational fields</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">•</span>
                <span><strong>Quantum Field Theory:</strong> Theoretical framework for understanding antigravity</span>
              </li>
            </ul>
          </Card>
        </div>
      ),
    },
    {
      id: 'materials',
      title: 'Materials and Tools',
      icon: <Wrench className="w-8 h-8" />,
      content: (
        <div className="space-y-8">
          <h2 className="text-4xl font-bold">Complete Component Catalog</h2>

          <Tabs defaultValue="structural" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="structural">Structural</TabsTrigger>
              <TabsTrigger value="honeycomb">Honeycomb</TabsTrigger>
              <TabsTrigger value="electronic">Electronic</TabsTrigger>
              <TabsTrigger value="tools">Tools</TabsTrigger>
            </TabsList>

            <TabsContent value="structural" className="space-y-6">
              <h3 className="text-2xl font-semibold">Structural Materials</h3>
              <div className="space-y-4">
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Aluminum Alloy Tubing</h4>
                  <p className="text-sm text-muted-foreground mb-3">6061-T6, 1.5" x 1.5" x 0.125"</p>
                  <p className="text-muted-foreground">Primary frame material providing structural support and rigidity</p>
                </Card>
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Aluminum Sheet Stock</h4>
                  <p className="text-sm text-muted-foreground mb-3">0.063" thickness</p>
                  <p className="text-muted-foreground">Used for panels and mounting brackets</p>
                </Card>
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Steel Reinforcement Plates</h4>
                  <p className="text-sm text-muted-foreground mb-3">Grade A36</p>
                  <p className="text-muted-foreground">Reinforcement at critical stress points</p>
                </Card>
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Titanium Fasteners</h4>
                  <p className="text-sm text-muted-foreground mb-3">Various sizes</p>
                  <p className="text-muted-foreground">High-strength connections and connectors</p>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="honeycomb" className="space-y-6">
              <h3 className="text-2xl font-semibold">Honeycomb Panel Materials</h3>
              <div className="space-y-4">
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Aramid Fiber Honeycomb Core</h4>
                  <p className="text-sm text-muted-foreground mb-3">3/8" cell size</p>
                  <p className="text-muted-foreground">Critical component for generating the Cavity Structural Effect</p>
                </Card>
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Carbon Fiber Face Sheets</h4>
                  <p className="text-sm text-muted-foreground mb-3">0.125" thickness</p>
                  <p className="text-muted-foreground">Lightweight, high-strength panel surfaces</p>
                </Card>
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Epoxy Resin</h4>
                  <p className="text-sm text-muted-foreground mb-3">Aerospace grade</p>
                  <p className="text-muted-foreground">Bonding and structural adhesive</p>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="electronic" className="space-y-6">
              <h3 className="text-2xl font-semibold">Electronic Components</h3>
              <div className="space-y-4">
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">High-Voltage Capacitor Bank</h4>
                  <p className="text-sm text-muted-foreground mb-3">50 kV, 10 μF total</p>
                  <p className="text-muted-foreground">Energy storage for electromagnetic system</p>
                </Card>
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Power Supply Unit</h4>
                  <p className="text-sm text-muted-foreground mb-3">5 kW, 3-phase</p>
                  <p className="text-muted-foreground">Main power distribution</p>
                </Card>
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Frequency Generator</h4>
                  <p className="text-sm text-muted-foreground mb-3">10 Hz - 10 kHz</p>
                  <p className="text-muted-foreground">Modulates electromagnetic field frequencies</p>
                </Card>
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Sensor Suite</h4>
                  <p className="text-sm text-muted-foreground mb-3">Accelerometers, gyroscopes, magnetometers</p>
                  <p className="text-muted-foreground">Real-time platform monitoring and feedback</p>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="tools" className="space-y-6">
              <h3 className="text-2xl font-semibold">Tools and Equipment</h3>
              <div className="space-y-4">
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Precision Drill Press</h4>
                  <p className="text-muted-foreground">With digital readout for accurate hole placement</p>
                </Card>
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Welding Equipment</h4>
                  <p className="text-muted-foreground">TIG welder recommended for superior quality</p>
                </Card>
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Soldering Station</h4>
                  <p className="text-muted-foreground">For electronic component assembly</p>
                </Card>
                <Card className="card-elevated p-6">
                  <h4 className="font-semibold mb-2">Measurement Tools</h4>
                  <p className="text-muted-foreground">Calipers, gauges, multimeter, oscilloscope</p>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      ),
    },
    {
      id: 'construction',
      title: 'Platform Construction Overview',
      icon: <Cog className="w-8 h-8" />,
      content: (
        <div className="space-y-8">
          <div>
            <h2 className="text-4xl font-bold mb-6">System Architecture and Design</h2>
            <p className="text-lg text-muted-foreground mb-6">
              The Grebennikov antigravity platform consists of several integrated systems working in concert. The overall design creates a stable, controllable platform capable of achieving antigravity lift through the Cavity Structural Effect.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="card-elevated p-8">
              <h3 className="text-2xl font-semibold mb-4">Platform Specifications</h3>
              <div className="space-y-3 text-muted-foreground">
                <p><strong>Length:</strong> 3 meters</p>
                <p><strong>Width:</strong> 2 meters</p>
                <p><strong>Height:</strong> 1.5 meters</p>
                <p><strong>Total Weight:</strong> ~150 kg</p>
                <p><strong>Payload Capacity:</strong> 100 kg</p>
              </div>
            </Card>

            <Card className="card-elevated p-8">
              <h3 className="text-2xl font-semibold mb-4">Major Components</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="text-accent">✓</span> Aluminum frame structure
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent">✓</span> Seven honeycomb panels
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent">✓</span> Pilot cabin with controls
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent">✓</span> Electromagnetic system
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent">✓</span> Landing gear system
                </li>
              </ul>
            </Card>
          </div>

          <Card className="card-elevated p-8 space-y-6">
            <h3 className="text-2xl font-semibold">System Integration</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Frame Structure</h4>
                <p className="text-muted-foreground">
                  The aluminum frame provides structural support and rigidity for all other components, with reinforcement plates at critical stress points.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Honeycomb Panel Configuration</h4>
                <p className="text-muted-foreground">
                  Seven honeycomb panels are arranged to maximize the Cavity Structural Effect: bottom panel (primary lift), top panel (secondary lift), four side panels (stability), and rear panel (directional control).
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Pilot Cabin</h4>
                <p className="text-muted-foreground">
                  The cabin provides pilot control and observation capabilities with joystick controls, rudder pedals, instrument displays, and emergency systems.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Control System</h4>
                <p className="text-muted-foreground">
                  The electromagnetic control system manages all platform functions including power distribution, coil activation, frequency modulation, sensor feedback, and safety interlocks.
                </p>
              </div>
            </div>
          </Card>
        </div>
      ),
    },
  ];

  // Add assembly stages to sections
  assemblyStages.forEach((stage) => {
    sections.push({
      id: `assembly-${stage.stageNumber}`,
      title: `Stage ${stage.stageNumber}: ${stage.title}`,
      icon: <Wrench className="w-8 h-8" />,
      content: (
        <div className="space-y-8">
          <div>
            <h2 className="text-4xl font-bold mb-2">{stage.title}</h2>
            <p className="text-lg text-muted-foreground mb-6">{stage.description}</p>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <Card className="card-elevated p-4">
                <p className="text-sm text-muted-foreground mb-1">Estimated Time</p>
                <p className="font-semibold">{stage.stageNumber === 1 ? '8-12 hours' : stage.stageNumber === 2 ? '10-14 hours' : stage.stageNumber === 3 ? '6-8 hours' : stage.stageNumber === 4 ? '12-16 hours' : stage.stageNumber === 5 ? '8-10 hours' : '10-12 hours'}</p>
              </Card>
              <Card className="card-elevated p-4">
                <p className="text-sm text-muted-foreground mb-1">Difficulty Level</p>
                <p className="font-semibold">{stage.stageNumber <= 2 ? 'Moderate' : stage.stageNumber <= 4 ? 'Advanced' : 'Expert'}</p>
              </Card>
            </div>
          </div>

          <Card className="card-elevated p-8 space-y-6">
            <h3 className="text-2xl font-semibold">Stage Overview</h3>
            <p className="text-muted-foreground">
              This stage covers all essential steps for {stage.description.toLowerCase()}. Follow the detailed instructions carefully and verify each step before proceeding to the next.
            </p>
          </Card>

          <Card className="card-elevated p-8 space-y-6">
            <h3 className="text-2xl font-semibold">Assembly Checklist</h3>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                <label key={item} className="flex items-center gap-3 p-3 hover:bg-muted rounded-lg cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 rounded" />
                  <span className="text-muted-foreground">Checklist item {item} completed</span>
                </label>
              ))}
            </div>
          </Card>
        </div>
      ),
    });
  });

  // Add remaining sections
  sections.push(
    {
      id: 'control-system',
      title: 'Control System',
      icon: <Cog className="w-8 h-8" />,
      content: (
        <div className="space-y-8">
          <h2 className="text-4xl font-bold">Control System Description</h2>
          <p className="text-lg text-muted-foreground">
            The control system manages all platform functions and provides the pilot with complete control over flight operations.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="card-elevated p-8">
              <h3 className="text-2xl font-semibold mb-4">Joystick Control</h3>
              <p className="text-muted-foreground mb-4">
                The primary control input device for vertical lift and forward/backward movement.
              </p>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>• Forward/Backward: Pitch control</li>
                <li>• Left/Right: Roll control</li>
                <li>• Up/Down: Vertical lift control</li>
              </ul>
            </Card>

            <Card className="card-elevated p-8">
              <h3 className="text-2xl font-semibold mb-4">Rudder Pedals</h3>
              <p className="text-muted-foreground mb-4">
                Secondary control for directional turning and yaw control.
              </p>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>• Left Pedal: Turn left</li>
                <li>• Right Pedal: Turn right</li>
                <li>• Differential: Coordinated turns</li>
              </ul>
            </Card>
          </div>

          <Card className="card-elevated p-8 space-y-6">
            <h3 className="text-2xl font-semibold">Operational Indicators</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Primary Displays</h4>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• Altitude indicator</li>
                  <li>• Speed indicator</li>
                  <li>• Attitude indicator</li>
                  <li>• Power status</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">System Status</h4>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• Electromagnetic coil status</li>
                  <li>• Frequency generator output</li>
                  <li>• Sensor readings</li>
                  <li>• Battery/Power level</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      ),
    },
    {
      id: 'testing',
      title: 'Testing & Calibration',
      icon: <AlertCircle className="w-8 h-8" />,
      content: (
        <div className="space-y-8">
          <h2 className="text-4xl font-bold">Testing and Calibration Procedures</h2>

          <Card className="card-elevated p-8 space-y-6">
            <h3 className="text-2xl font-semibold">Pre-Flight Checklist</h3>
            <div className="space-y-3">
              {['Structural integrity verified', 'All fasteners tight', 'Electrical connections secure', 'Sensors calibrated', 'Control systems responsive', 'Emergency systems functional', 'Fuel/Power adequate', 'Weather conditions acceptable'].map((item, idx) => (
                <label key={idx} className="flex items-center gap-3 p-3 hover:bg-muted rounded-lg cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 rounded" />
                  <span className="text-muted-foreground">{item}</span>
                </label>
              ))}
            </div>
          </Card>

          <Card className="card-elevated p-8 space-y-6">
            <h3 className="text-2xl font-semibold">Calibration Procedures</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Sensor Calibration</h4>
                <p className="text-muted-foreground text-sm">
                  Calibrate all sensors according to manufacturer specifications. Verify accelerometer zero-g readings, gyroscope drift, and magnetometer alignment.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Control System Calibration</h4>
                <p className="text-muted-foreground text-sm">
                  Adjust joystick sensitivity and rudder pedal response. Verify control signal paths and response timing.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Electromagnetic System Tuning</h4>
                <p className="text-muted-foreground text-sm">
                  Tune frequency generator to optimal frequencies. Verify coil activation and field strength.
                </p>
              </div>
            </div>
          </Card>

          <Card className="card-elevated p-8 space-y-6">
            <h3 className="text-2xl font-semibold">Troubleshooting Guide</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">No Lift Generated</h4>
                <p className="text-muted-foreground text-sm">
                  Check electromagnetic coil power, verify frequency generator operation, inspect honeycomb panels for damage, verify sensor calibration.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Unstable Flight</h4>
                <p className="text-muted-foreground text-sm">
                  Recalibrate sensors, verify control system response, check for structural damage, inspect panel alignment.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Instrument Malfunction</h4>
                <p className="text-muted-foreground text-sm">
                  Verify electrical connections, test sensor operation, check display circuits, review error logs.
                </p>
              </div>
            </div>
          </Card>
        </div>
      ),
    },
    {
      id: 'launch',
      title: 'Launch & Flight Procedures',
      icon: <Rocket className="w-8 h-8" />,
      content: (
        <div className="space-y-8">
          <h2 className="text-4xl font-bold">Flight Operations</h2>

          <Card className="card-elevated p-8 space-y-6 border-2 border-destructive">
            <h3 className="text-2xl font-semibold flex items-center gap-2">
              <AlertCircle className="w-6 h-6" />
              Safety Warnings
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-destructive font-bold">⚠</span>
                <span>High-voltage electrical systems present - extreme caution required</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-destructive font-bold">⚠</span>
                <span>Never operate without proper safety equipment and training</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-destructive font-bold">⚠</span>
                <span>Verify all systems before each flight</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-destructive font-bold">⚠</span>
                <span>Maintain safe altitude and distance from obstacles</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-destructive font-bold">⚠</span>
                <span>Always have emergency procedures ready</span>
              </li>
            </ul>
          </Card>

          <Card className="card-elevated p-8 space-y-6">
            <h3 className="text-2xl font-semibold">Launch Sequence</h3>
            <ol className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="font-bold text-accent">1.</span>
                <span>Perform pre-flight checklist</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-accent">2.</span>
                <span>Activate power supply and verify all systems</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-accent">3.</span>
                <span>Activate electromagnetic coil system</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-accent">4.</span>
                <span>Gradually increase frequency generator output</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-accent">5.</span>
                <span>Monitor lift generation and sensor readings</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-accent">6.</span>
                <span>Gently apply joystick input to initiate lift</span>
              </li>
            </ol>
          </Card>

          <Card className="card-elevated p-8 space-y-6">
            <h3 className="text-2xl font-semibold">Flight Operations</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Altitude Control</h4>
                <p className="text-muted-foreground text-sm">
                  Use joystick vertical control to adjust altitude. Monitor altitude indicator and maintain safe altitude above terrain.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Directional Control</h4>
                <p className="text-muted-foreground text-sm">
                  Use joystick for pitch and roll control. Use rudder pedals for yaw control. Coordinate inputs for smooth flight.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Speed Management</h4>
                <p className="text-muted-foreground text-sm">
                  Adjust joystick forward/backward to control speed. Monitor speed indicator and maintain safe operating speeds.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">System Monitoring</h4>
                <p className="text-muted-foreground text-sm">
                  Continuously monitor all instruments and system status. Watch for any anomalies or warning indicators.
                </p>
              </div>
            </div>
          </Card>
        </div>
      ),
    },
    {
      id: 'faq',
      title: 'FAQ',
      icon: <HelpCircle className="w-8 h-8" />,
      content: (
        <div className="space-y-8">
          <h2 className="text-4xl font-bold">Frequently Asked Questions</h2>

          <div className="space-y-3">
            {faqItems.map((item) => (
              <Card
                key={item.id}
                className="card-elevated p-6 cursor-pointer hover:shadow-refined transition-shadow"
                onClick={() => setExpandedFAQ(expandedFAQ === item.id ? null : item.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">{item.question}</h3>
                    {expandedFAQ === item.id && (
                      <p className="text-muted-foreground mt-4 animate-slide-down">{item.answer}</p>
                    )}
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-accent flex-shrink-0 transition-transform ${
                      expandedFAQ === item.id ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      ),
    }
  );

  const currentSection = sections.find((s) => s.id === activeSection) || sections[0];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Q&A Assistant */}
      <GrebennikoffQAAssistant
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        context={activeSection}
      />

      {/* Sidebar Navigation */}
      <aside className="hidden lg:flex w-64 bg-card border-r border-border flex-col fixed h-screen overflow-y-auto">
        <div className="p-6 border-b border-border sticky top-0 bg-card">
          <h1 className="text-xl font-bold text-accent">Grebennikov Guide</h1>
          <p className="text-xs text-muted-foreground mt-1">Antigravity Platform</p>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all text-sm font-medium ${
                activeSection === section.id
                  ? 'bg-accent text-accent-foreground shadow-refined'
                  : 'text-muted-foreground hover:bg-muted'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{section.icon}</span>
                <span className="line-clamp-2">{section.title}</span>
              </div>
            </button>
          ))}
        </nav>

        {/* AI Assistant Button */}
        <div className="p-6 border-t border-border space-y-4">
          <Button
            onClick={() => setIsAssistantOpen(!isAssistantOpen)}
            className="w-full btn-primary flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Ask Assistant
          </Button>
          {user && (
            <div>
              <p className="text-xs text-muted-foreground mb-2">Logged in as</p>
              <p className="text-sm font-medium truncate">{user.name || user.email}</p>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Progress bar */}
          <div className="fixed top-0 left-0 right-0 h-1 bg-muted z-50">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* Content */}
          <div className="animate-fade-in">{currentSection.content}</div>

          {/* Navigation buttons */}
          <div className="flex gap-4 mt-16 pt-8 border-t border-border">
            <Button
              className="btn-secondary"
              onClick={() => {
                const currentIndex = sections.findIndex((s) => s.id === activeSection);
                if (currentIndex > 0) {
                  setActiveSection(sections[currentIndex - 1].id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              disabled={sections.findIndex((s) => s.id === activeSection) === 0}
            >
              ← Previous
            </Button>
            <Button
              className="btn-primary ml-auto"
              onClick={() => {
                const currentIndex = sections.findIndex((s) => s.id === activeSection);
                if (currentIndex < sections.length - 1) {
                  setActiveSection(sections[currentIndex + 1].id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              disabled={sections.findIndex((s) => s.id === activeSection) === sections.length - 1}
            >
              Next →
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
