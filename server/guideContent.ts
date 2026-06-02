/**
 * Comprehensive guide content for the Grebennikov Antigravity Platform
 * All terminology and section names are preserved exactly as specified
 */

export interface Section {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  content: string;
  subsections?: Subsection[];
}

export interface Subsection {
  id: string;
  title: string;
  content: string;
  items?: string[];
}

export interface AssemblyStage {
  stageNumber: number;
  title: string;
  description: string;
  estimatedTime: string;
  tools: string[];
  materials: string[];
  steps: AssemblyStep[];
  checklist: ChecklistItem[];
  warnings: string[];
}

export interface AssemblyStep {
  stepNumber: number;
  title: string;
  description: string;
  details: string[];
  tips: string[];
}

export interface ChecklistItem {
  id: string;
  task: string;
  completed: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const guideContent: Section[] = [
  {
    id: 'landing',
    title: 'Grebennikov Antigravity Platform',
    subtitle: 'Complete Guide to Construction and Operation',
    icon: '🚀',
    content: 'Welcome to the comprehensive guide for understanding and building the Grebennikov antigravity platform. This guide covers everything from the theoretical foundations of the Cavity Structural Effect to practical assembly procedures and flight operations.',
  },
  {
    id: 'theory',
    title: 'Theory: Cavity Structural Effect (CSE/EPS)',
    subtitle: 'Understanding the Antigravity Principle',
    icon: '⚛️',
    content: `The Cavity Structural Effect (CSE), also known as the Effect of Hollow Structures (EPS), represents a revolutionary principle in antigravity research discovered by Viktor Grebennikov. This effect is based on the observation that certain hollow or cavity-filled structures, particularly those found in nature such as insect exoskeletons, exhibit unusual gravitational properties.

The fundamental principle operates through the interaction of electromagnetic fields with the geometric properties of hollow structures. When properly configured, these structures can create localized gravitational anomalies that reduce or counteract the effect of Earth's gravitational field.

Scientific research into antigravity has explored various mechanisms including:
- Electromagnetic field manipulation and shielding
- Geometric resonance and cavity harmonics
- Quantum mechanical effects at the structural level
- Interaction between hollow structures and gravitational waves

The Grebennikov platform applies these principles through a carefully designed system of honeycomb panels and structural cavities that work in concert with electromagnetic systems to achieve controlled antigravity lift.`,
    subsections: [
      {
        id: 'cse-principles',
        title: 'CSE/EPS Principles',
        content: 'The Cavity Structural Effect operates on the principle that hollow structures with specific geometric properties interact with gravitational fields in unique ways. The honeycomb structure, found extensively in nature, provides an optimal configuration for this effect.',
        items: [
          'Geometric resonance of cavity structures',
          'Electromagnetic field interactions',
          'Harmonic frequencies and structural vibration',
          'Gravitational field manipulation',
          'Quantum tunneling effects in cavities',
        ],
      },
      {
        id: 'scientific-background',
        title: 'Scientific Background',
        content: 'Research into antigravity has been conducted by scientists worldwide, including notable experiments with superconductors and electromagnetic systems. The Grebennikov platform represents a practical application of these theoretical principles.',
        items: [
          'Podkletnov superconductor experiments',
          'Electromagnetic shielding research',
          'Geometric resonance studies',
          'Quantum field theory applications',
          'Natural antigravity phenomena in nature',
        ],
      },
    ],
  },
  {
    id: 'materials',
    title: 'Materials and Tools',
    subtitle: 'Complete Component Catalog',
    icon: '🔧',
    content: 'This section provides a comprehensive illustrated catalog of all required materials, components, and tools needed for constructing the Grebennikov antigravity platform. Each component is essential for proper functioning of the system.',
    subsections: [
      {
        id: 'structural-materials',
        title: 'Structural Materials',
        content: 'The frame and structural components form the foundation of the platform.',
        items: [
          'Aluminum alloy tubing (6061-T6, 1.5" x 1.5" x 0.125")',
          'Aluminum sheet stock (0.063" thickness)',
          'Steel reinforcement plates (grade A36)',
          'Titanium fasteners and connectors',
          'Composite materials for panel construction',
        ],
      },
      {
        id: 'honeycomb-materials',
        title: 'Honeycomb Panel Materials',
        content: 'Honeycomb panels are the critical component for generating the Cavity Structural Effect.',
        items: [
          'Aramid fiber honeycomb core (3/8" cell size)',
          'Carbon fiber face sheets (0.125" thickness)',
          'Epoxy resin (aerospace grade)',
          'Fiberglass reinforcement cloth',
          'Honeycomb adhesive (structural epoxy)',
        ],
      },
      {
        id: 'electronic-components',
        title: 'Electronic Components',
        content: 'Electronic systems control and power the antigravity effect.',
        items: [
          'High-voltage capacitor bank (50 kV, 10 μF total)',
          'Power supply unit (5 kW, 3-phase)',
          'Control circuit board (custom PCB)',
          'Electromagnetic coils (copper wire, 16 AWG)',
          'Frequency generator (10 Hz - 10 kHz)',
          'Sensor suite (accelerometers, gyroscopes, magnetometers)',
          'Data acquisition system',
        ],
      },
      {
        id: 'tools-equipment',
        title: 'Tools and Equipment',
        content: 'Specialized tools are required for precise assembly.',
        items: [
          'Precision drill press with digital readout',
          'Milling machine or CNC router',
          'Welding equipment (TIG welder recommended)',
          'Soldering station and electronics tools',
          'Multimeter and oscilloscope',
          'Torque wrench set (metric and imperial)',
          'Precision measurement tools (calipers, gauges)',
          'Safety equipment (gloves, goggles, protective gear)',
        ],
      },
    ],
  },
  {
    id: 'construction',
    title: 'Platform Construction Overview',
    subtitle: 'System Architecture and Design',
    icon: '🏗️',
    content: `The Grebennikov antigravity platform consists of several integrated systems working in concert. The overall design creates a stable, controllable platform capable of achieving antigravity lift through the Cavity Structural Effect.

The platform measures approximately 3 meters in length, 2 meters in width, and 1.5 meters in height. The total weight is approximately 150 kg, with a design payload capacity of 100 kg.

Major structural components include:
- Aluminum frame providing structural support
- Seven honeycomb panels arranged in a specific geometric configuration
- Pilot cabin with controls and instrumentation
- Electromagnetic system with power distribution
- Landing gear and stabilization systems`,
    subsections: [
      {
        id: 'frame-structure',
        title: 'Frame Structure',
        content: 'The frame provides structural support and rigidity for all other components.',
        items: [
          'Main longitudinal beams (aluminum 6061-T6)',
          'Lateral support beams and cross-bracing',
          'Vertical support columns',
          'Landing gear attachment points',
          'Component mounting brackets',
        ],
      },
      {
        id: 'honeycomb-configuration',
        title: 'Honeycomb Panel Configuration',
        content: 'Seven honeycomb panels are arranged to maximize the Cavity Structural Effect.',
        items: [
          'Bottom panel (primary lift generation)',
          'Top panel (secondary lift and stability)',
          'Four side panels (lateral stability and field containment)',
          'Rear panel (directional control)',
        ],
      },
      {
        id: 'cabin-layout',
        title: 'Cabin Layout',
        content: 'The pilot cabin provides control and observation capabilities.',
        items: [
          'Pilot seat with safety restraints',
          'Control joystick and rudder pedals',
          'Instrument panel with displays',
          'Emergency systems and controls',
          'Viewport for observation',
        ],
      },
      {
        id: 'control-integration',
        title: 'Control System Integration',
        content: 'The control system manages all platform functions.',
        items: [
          'Main power distribution',
          'Electromagnetic coil activation',
          'Frequency modulation system',
          'Sensor feedback loops',
          'Safety interlocks',
        ],
      },
    ],
  },
];

export const assemblyStages: AssemblyStage[] = [
  {
    stageNumber: 1,
    title: 'Frame Assembly',
    description: 'Construct the main structural frame that will support all other components.',
    estimatedTime: '8-12 hours',
    tools: ['Drill press', 'Milling machine', 'Welding equipment', 'Measurement tools', 'Torque wrench'],
    materials: ['Aluminum tubing', 'Steel reinforcement plates', 'Titanium fasteners', 'Welding rod'],
    steps: [
      {
        stepNumber: 1,
        title: 'Cut Frame Members',
        description: 'Cut all aluminum tubing and steel components to specified dimensions.',
        details: [
          'Main longitudinal beams: 3000 mm length',
          'Lateral beams: 2000 mm length',
          'Vertical columns: 1500 mm length',
          'Cross-bracing members: various lengths',
          'Ensure all cuts are square and precise',
        ],
        tips: [
          'Use a miter saw with aluminum blade for clean cuts',
          'Measure twice, cut once',
          'Deburr all cut edges to prevent injuries',
        ],
      },
      {
        stepNumber: 2,
        title: 'Drill Mounting Holes',
        description: 'Drill all connection points with precision.',
        details: [
          'Use drill press for accuracy',
          'Drill holes for bolted connections',
          'Tap holes for threaded inserts',
          'Ensure hole alignment across all members',
        ],
        tips: [
          'Use center punch to mark hole locations',
          'Start with small pilot holes',
          'Use cutting fluid for cleaner holes',
        ],
      },
      {
        stepNumber: 3,
        title: 'Weld Primary Joints',
        description: 'Weld the main structural joints.',
        details: [
          'Weld main longitudinal beam connections',
          'Weld lateral beam intersections',
          'Weld vertical column supports',
          'Perform visual inspection of all welds',
        ],
        tips: [
          'Use TIG welding for superior quality',
          'Maintain consistent travel speed',
          'Allow welds to cool naturally',
        ],
      },
      {
        stepNumber: 4,
        title: 'Install Reinforcement Plates',
        description: 'Add steel reinforcement at critical stress points.',
        details: [
          'Install corner reinforcement plates',
          'Bolt reinforcement plates to frame',
          'Torque all fasteners to specification',
          'Verify alignment and fit',
        ],
        tips: [
          'Use shims if necessary for perfect alignment',
          'Apply thread-locking compound to fasteners',
        ],
      },
      {
        stepNumber: 5,
        title: 'Install Landing Gear',
        description: 'Attach the landing gear assembly.',
        details: [
          'Install landing gear attachment brackets',
          'Mount shock absorbers',
          'Install wheels or skids',
          'Test landing gear operation',
        ],
        tips: [
          'Ensure landing gear is level',
          'Verify smooth operation of shock absorbers',
        ],
      },
      {
        stepNumber: 6,
        title: 'Final Frame Inspection',
        description: 'Verify frame integrity and alignment.',
        details: [
          'Check all welds for cracks or defects',
          'Verify frame dimensions and squareness',
          'Test structural rigidity',
          'Document any issues for correction',
        ],
        tips: [
          'Use a level to check frame alignment',
          'Perform stress testing on critical joints',
        ],
      },
    ],
    checklist: [
      { id: 'stage1-1', task: 'All frame members cut to specification', completed: false },
      { id: 'stage1-2', task: 'All mounting holes drilled and deburred', completed: false },
      { id: 'stage1-3', task: 'Primary welds completed and inspected', completed: false },
      { id: 'stage1-4', task: 'Reinforcement plates installed', completed: false },
      { id: 'stage1-5', task: 'Landing gear installed and tested', completed: false },
      { id: 'stage1-6', task: 'Frame dimensions verified', completed: false },
      { id: 'stage1-7', task: 'Frame passes structural inspection', completed: false },
    ],
    warnings: [
      'Wear appropriate safety equipment when welding',
      'Ensure proper ventilation when welding',
      'Hot metal can cause severe burns - allow adequate cooling time',
      'Use proper lifting techniques for heavy components',
    ],
  },
  {
    stageNumber: 2,
    title: 'Honeycomb Panel Installation',
    description: 'Install the seven honeycomb panels that generate the Cavity Structural Effect.',
    estimatedTime: '10-14 hours',
    tools: ['Epoxy application tools', 'Clamps', 'Measurement tools', 'Vacuum bagging equipment'],
    materials: ['Honeycomb panels (7 units)', 'Structural epoxy', 'Release film', 'Breather cloth'],
    steps: [
      {
        stepNumber: 1,
        title: 'Prepare Panel Mounting Surface',
        description: 'Prepare the frame for panel installation.',
        details: [
          'Clean all mounting surfaces',
          'Remove any dirt, oil, or contaminants',
          'Apply primer to frame surfaces',
          'Allow primer to cure per manufacturer specifications',
        ],
        tips: [
          'Use isopropyl alcohol for cleaning',
          'Ensure surfaces are completely dry before priming',
        ],
      },
      {
        stepNumber: 2,
        title: 'Position Bottom Panel',
        description: 'Install the primary bottom honeycomb panel.',
        details: [
          'Position bottom panel on frame',
          'Ensure proper alignment and spacing',
          'Apply structural epoxy to mounting points',
          'Clamp panel in place',
          'Allow epoxy to cure (typically 24 hours)',
        ],
        tips: [
          'Use shims to ensure level installation',
          'Verify panel is centered on frame',
        ],
      },
      {
        stepNumber: 3,
        title: 'Install Side Panels',
        description: 'Install the four side honeycomb panels.',
        details: [
          'Position first side panel',
          'Apply epoxy to mounting points',
          'Clamp and align with frame',
          'Repeat for remaining three side panels',
          'Ensure all panels are properly aligned',
        ],
        tips: [
          'Install panels in sequence to maintain symmetry',
          'Use spacers to maintain consistent gaps',
        ],
      },
      {
        stepNumber: 4,
        title: 'Install Top Panel',
        description: 'Install the secondary top honeycomb panel.',
        details: [
          'Position top panel on frame',
          'Apply structural epoxy',
          'Clamp in place',
          'Verify alignment with bottom panel',
          'Allow full cure time',
        ],
        tips: [
          'Ensure top panel is parallel to bottom panel',
        ],
      },
      {
        stepNumber: 5,
        title: 'Install Rear Panel',
        description: 'Install the rear directional control panel.',
        details: [
          'Position rear panel',
          'Apply epoxy and clamp',
          'Verify alignment with other panels',
          'Allow cure time',
        ],
        tips: [
          'Rear panel should be perpendicular to bottom panel',
        ],
      },
      {
        stepNumber: 6,
        title: 'Verify Panel Integration',
        description: 'Verify all panels are properly installed and integrated.',
        details: [
          'Check all panel connections',
          'Verify no gaps or misalignments',
          'Test panel rigidity',
          'Inspect epoxy joints for quality',
        ],
        tips: [
          'Gently tap panels to check for loose connections',
        ],
      },
    ],
    checklist: [
      { id: 'stage2-1', task: 'All mounting surfaces prepared and primed', completed: false },
      { id: 'stage2-2', task: 'Bottom panel installed and cured', completed: false },
      { id: 'stage2-3', task: 'All four side panels installed', completed: false },
      { id: 'stage2-4', task: 'Top panel installed and cured', completed: false },
      { id: 'stage2-5', task: 'Rear panel installed and cured', completed: false },
      { id: 'stage2-6', task: 'All panel connections verified', completed: false },
      { id: 'stage2-7', task: 'Panel system passes structural test', completed: false },
    ],
    warnings: [
      'Structural epoxy is toxic - use in well-ventilated area',
      'Wear gloves when handling epoxy',
      'Do not allow epoxy to contact skin',
      'Allow full cure time before proceeding',
    ],
  },
  {
    stageNumber: 3,
    title: 'Cabin Installation',
    description: 'Install the pilot cabin with controls and instrumentation.',
    estimatedTime: '6-8 hours',
    tools: ['Drill press', 'Welding equipment', 'Measurement tools', 'Assembly fixtures'],
    materials: ['Cabin frame materials', 'Viewport glass', 'Seat assembly', 'Safety harness'],
    steps: [
      {
        stepNumber: 1,
        title: 'Construct Cabin Frame',
        description: 'Build the cabin frame structure.',
        details: [
          'Weld cabin frame members',
          'Install door frame',
          'Install window frame',
          'Verify cabin dimensions',
        ],
        tips: [
          'Ensure cabin is structurally sound',
        ],
      },
      {
        stepNumber: 2,
        title: 'Install Viewport',
        description: 'Install the viewport for pilot observation.',
        details: [
          'Install viewport glass or acrylic',
          'Seal with appropriate sealant',
          'Verify visibility and clarity',
        ],
        tips: [
          'Use anti-reflective coating if available',
        ],
      },
      {
        stepNumber: 3,
        title: 'Install Pilot Seat',
        description: 'Install the pilot seat with safety restraints.',
        details: [
          'Mount seat frame to cabin floor',
          'Install seat cushion and back support',
          'Install safety harness attachment points',
          'Install seat belt system',
        ],
        tips: [
          'Ensure seat is comfortable and secure',
        ],
      },
      {
        stepNumber: 4,
        title: 'Install Instrument Panel',
        description: 'Install the instrument panel and displays.',
        details: [
          'Mount instrument panel frame',
          'Install instrument mounting brackets',
          'Route cable conduit',
          'Prepare for instrument installation',
        ],
        tips: [
          'Ensure panel is easily visible from pilot seat',
        ],
      },
      {
        stepNumber: 5,
        title: 'Install Control Systems',
        description: 'Install control joystick and rudder pedals.',
        details: [
          'Mount joystick assembly',
          'Install rudder pedals',
          'Route control cables',
          'Test control movement',
        ],
        tips: [
          'Ensure controls are within easy reach of pilot',
        ],
      },
      {
        stepNumber: 6,
        title: 'Mount Cabin to Frame',
        description: 'Attach cabin assembly to main frame.',
        details: [
          'Position cabin on frame',
          'Install vibration isolation mounts',
          'Bolt cabin to frame',
          'Verify alignment and fit',
        ],
        tips: [
          'Use vibration isolation to reduce noise and vibration',
        ],
      },
    ],
    checklist: [
      { id: 'stage3-1', task: 'Cabin frame constructed and welded', completed: false },
      { id: 'stage3-2', task: 'Viewport installed and sealed', completed: false },
      { id: 'stage3-3', task: 'Pilot seat installed with harness', completed: false },
      { id: 'stage3-4', task: 'Instrument panel frame installed', completed: false },
      { id: 'stage3-5', task: 'Control joystick and pedals installed', completed: false },
      { id: 'stage3-6', task: 'Cabin mounted to main frame', completed: false },
      { id: 'stage3-7', task: 'Cabin passes structural and fit tests', completed: false },
    ],
    warnings: [
      'Ensure all welds are properly inspected',
      'Verify cabin is properly secured to frame',
      'Test all controls for proper operation',
    ],
  },
  {
    stageNumber: 4,
    title: 'Control System Installation',
    description: 'Install the electromagnetic control system with power distribution.',
    estimatedTime: '12-16 hours',
    tools: ['Soldering station', 'Multimeter', 'Oscilloscope', 'Wire crimper', 'Cable management tools'],
    materials: ['Control circuit board', 'Electromagnetic coils', 'Power supply', 'Wiring and connectors', 'Cable conduit'],
    steps: [
      {
        stepNumber: 1,
        title: 'Assemble Control Circuit Board',
        description: 'Assemble the main control circuit board.',
        details: [
          'Solder all components to PCB',
          'Install capacitor bank',
          'Install frequency generator',
          'Install sensor interface circuits',
          'Test all circuits with multimeter',
        ],
        tips: [
          'Use flux and solder wick for clean connections',
          'Test each circuit section before proceeding',
        ],
      },
      {
        stepNumber: 2,
        title: 'Install Power Supply',
        description: 'Install the main power supply unit.',
        details: [
          'Mount power supply in protected location',
          'Install input power connections',
          'Install output power distribution',
          'Verify power output with multimeter',
        ],
        tips: [
          'Ensure adequate cooling for power supply',
        ],
      },
      {
        stepNumber: 3,
        title: 'Install Electromagnetic Coils',
        description: 'Install the electromagnetic coil system.',
        details: [
          'Position coils in honeycomb panels',
          'Secure coils with non-magnetic fasteners',
          'Route coil wiring to control board',
          'Verify coil continuity',
        ],
        tips: [
          'Ensure coils are properly insulated',
        ],
      },
      {
        stepNumber: 4,
        title: 'Route Power Distribution',
        description: 'Route power distribution cables throughout platform.',
        details: [
          'Install cable conduit',
          'Route power cables from supply to coils',
          'Route control signal cables',
          'Install cable management',
          'Label all cables',
        ],
        tips: [
          'Keep power and signal cables separated',
          'Use shielded cable for signal lines',
        ],
      },
      {
        stepNumber: 5,
        title: 'Install Sensor Systems',
        description: 'Install accelerometers, gyroscopes, and other sensors.',
        details: [
          'Mount accelerometers on frame',
          'Install gyroscopes for orientation sensing',
          'Install magnetometers',
          'Route sensor cables to control board',
          'Verify sensor operation',
        ],
        tips: [
          'Calibrate sensors after installation',
        ],
      },
      {
        stepNumber: 6,
        title: 'Test Control System',
        description: 'Perform comprehensive control system testing.',
        details: [
          'Test power supply output',
          'Test frequency generator operation',
          'Test sensor inputs',
          'Test control signal paths',
          'Verify system response',
        ],
        tips: [
          'Use oscilloscope to verify signal quality',
        ],
      },
    ],
    checklist: [
      { id: 'stage4-1', task: 'Control circuit board assembled and tested', completed: false },
      { id: 'stage4-2', task: 'Power supply installed and verified', completed: false },
      { id: 'stage4-3', task: 'Electromagnetic coils installed', completed: false },
      { id: 'stage4-4', task: 'Power distribution routed and labeled', completed: false },
      { id: 'stage4-5', task: 'Sensor systems installed and calibrated', completed: false },
      { id: 'stage4-6', task: 'Control system passes functional test', completed: false },
      { id: 'stage4-7', task: 'All connections verified and documented', completed: false },
    ],
    warnings: [
      'High voltage present - exercise extreme caution',
      'Disconnect power before working on circuits',
      'Use proper ESD protection when handling electronics',
      'Verify all connections before powering on',
    ],
  },
  {
    stageNumber: 5,
    title: 'Electrical Systems Integration',
    description: 'Integrate all electrical systems and verify functionality.',
    estimatedTime: '8-10 hours',
    tools: ['Multimeter', 'Oscilloscope', 'Power supply', 'Test equipment'],
    materials: ['Wiring', 'Connectors', 'Fuses', 'Circuit breakers'],
    steps: [
      {
        stepNumber: 1,
        title: 'Install Main Power Distribution',
        description: 'Install main power distribution panel.',
        details: [
          'Mount distribution panel',
          'Install circuit breakers',
          'Install main power switch',
          'Route main power lines',
        ],
        tips: [
          'Ensure proper circuit breaker sizing',
        ],
      },
      {
        stepNumber: 2,
        title: 'Connect Coil Power',
        description: 'Connect electromagnetic coils to power system.',
        details: [
          'Connect coil power lines',
          'Install coil protection circuits',
          'Verify coil power connections',
          'Test coil activation',
        ],
        tips: [
          'Verify correct polarity before connecting',
        ],
      },
      {
        stepNumber: 3,
        title: 'Connect Sensor Systems',
        description: 'Connect all sensor systems to control board.',
        details: [
          'Connect accelerometer inputs',
          'Connect gyroscope inputs',
          'Connect magnetometer inputs',
          'Verify sensor signals',
        ],
        tips: [
          'Use shielded cables for sensor connections',
        ],
      },
      {
        stepNumber: 4,
        title: 'Install Instrument Displays',
        description: 'Install instrument displays and indicators.',
        details: [
          'Install altitude indicator',
          'Install speed indicator',
          'Install attitude indicator',
          'Install power status indicator',
          'Test all displays',
        ],
        tips: [
          'Ensure displays are clearly visible',
        ],
      },
      {
        stepNumber: 5,
        title: 'Install Safety Systems',
        description: 'Install emergency power-down and safety systems.',
        details: [
          'Install emergency power-off switch',
          'Install backup power system',
          'Install safety interlocks',
          'Test emergency systems',
        ],
        tips: [
          'Ensure emergency systems are easily accessible',
        ],
      },
      {
        stepNumber: 6,
        title: 'System Integration Test',
        description: 'Perform comprehensive system integration test.',
        details: [
          'Test all power circuits',
          'Test all sensor inputs',
          'Test all displays',
          'Test emergency systems',
          'Verify system response',
        ],
        tips: [
          'Document all test results',
        ],
      },
    ],
    checklist: [
      { id: 'stage5-1', task: 'Main power distribution installed', completed: false },
      { id: 'stage5-2', task: 'Coil power connections verified', completed: false },
      { id: 'stage5-3', task: 'All sensor systems connected', completed: false },
      { id: 'stage5-4', task: 'Instrument displays installed and tested', completed: false },
      { id: 'stage5-5', task: 'Safety systems installed and tested', completed: false },
      { id: 'stage5-6', task: 'System integration test passed', completed: false },
      { id: 'stage5-7', task: 'All electrical systems documented', completed: false },
    ],
    warnings: [
      'High voltage present - extreme caution required',
      'Verify all connections before power-up',
      'Test emergency systems thoroughly',
    ],
  },
  {
    stageNumber: 6,
    title: 'Final Assembly & Testing',
    description: 'Complete final assembly and perform comprehensive testing.',
    estimatedTime: '10-12 hours',
    tools: ['Test equipment', 'Measurement tools', 'Safety equipment'],
    materials: ['Paint', 'Decals', 'Documentation'],
    steps: [
      {
        stepNumber: 1,
        title: 'Complete Mechanical Assembly',
        description: 'Complete all remaining mechanical assembly tasks.',
        details: [
          'Install all access panels',
          'Install cable covers and conduit',
          'Install vibration dampers',
          'Verify all fasteners are tight',
        ],
        tips: [
          'Use torque wrench to verify fastener tightness',
        ],
      },
      {
        stepNumber: 2,
        title: 'Paint and Finish',
        description: 'Apply protective paint and finish.',
        details: [
          'Clean all surfaces',
          'Apply primer',
          'Apply final paint coat',
          'Apply decals and markings',
          'Allow paint to cure',
        ],
        tips: [
          'Use high-quality aerospace paint',
        ],
      },
      {
        stepNumber: 3,
        title: 'Pre-Flight Systems Check',
        description: 'Perform comprehensive pre-flight systems check.',
        details: [
          'Check all structural connections',
          'Check all electrical connections',
          'Check all control systems',
          'Check all safety systems',
          'Verify all instruments',
        ],
        tips: [
          'Create detailed checklist',
        ],
      },
      {
        stepNumber: 4,
        title: 'Ground Testing',
        description: 'Perform ground-based system testing.',
        details: [
          'Test power system operation',
          'Test electromagnetic coil activation',
          'Test control system response',
          'Test sensor systems',
          'Verify system stability',
        ],
        tips: [
          'Document all test results',
        ],
      },
      {
        stepNumber: 5,
        title: 'Calibration and Adjustment',
        description: 'Calibrate and adjust all systems.',
        details: [
          'Calibrate sensors',
          'Adjust control sensitivity',
          'Tune electromagnetic system',
          'Verify system response',
          'Document calibration settings',
        ],
        tips: [
          'Keep detailed calibration records',
        ],
      },
      {
        stepNumber: 6,
        title: 'Final Inspection and Certification',
        description: 'Perform final inspection and prepare for operation.',
        details: [
          'Verify all systems operational',
          'Verify all safety systems functional',
          'Document all test results',
          'Create operation manual',
          'Prepare for first flight',
        ],
        tips: [
          'Maintain detailed documentation',
        ],
      },
    ],
    checklist: [
      { id: 'stage6-1', task: 'All mechanical assembly completed', completed: false },
      { id: 'stage6-2', task: 'Paint and finish applied', completed: false },
      { id: 'stage6-3', task: 'Pre-flight systems check completed', completed: false },
      { id: 'stage6-4', task: 'Ground testing completed successfully', completed: false },
      { id: 'stage6-5', task: 'All systems calibrated and adjusted', completed: false },
      { id: 'stage6-6', task: 'Final inspection passed', completed: false },
      { id: 'stage6-7', task: 'Platform ready for operation', completed: false },
    ],
    warnings: [
      'Verify all systems before operation',
      'Never operate without proper safety equipment',
      'Maintain detailed operation logs',
    ],
  },
];

export const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is the Cavity Structural Effect (CSE/EPS)?',
    answer: 'The Cavity Structural Effect, also known as the Effect of Hollow Structures (EPS), is a phenomenon where hollow or cavity-filled structures exhibit unusual gravitational properties. When properly configured, these structures can create localized gravitational anomalies that reduce or counteract Earth\'s gravitational field. The Grebennikov platform applies this principle through a system of honeycomb panels and electromagnetic systems.',
    category: 'Theory',
  },
  {
    id: 'faq-2',
    question: 'How does the Grebennikov platform achieve antigravity?',
    answer: 'The platform achieves antigravity through the combination of the Cavity Structural Effect and electromagnetic systems. The honeycomb panels generate the CSE/EPS, while electromagnetic coils amplify and control this effect. The frequency generator modulates the electromagnetic field at specific frequencies to maximize the antigravity effect. This creates a localized gravitational anomaly that allows the platform to lift.',
    category: 'Theory',
  },
  {
    id: 'faq-3',
    question: 'What are the essential materials for construction?',
    answer: 'Essential materials include: aluminum alloy tubing for the frame, aramid fiber honeycomb core with carbon fiber face sheets for the panels, high-voltage capacitors, electromagnetic coils, a frequency generator, and a power supply system. Additionally, structural epoxy, titanium fasteners, and various electronic components are required. A complete materials list with specifications is provided in the Materials and Tools section.',
    category: 'Construction',
  },
  {
    id: 'faq-4',
    question: 'How long does assembly typically take?',
    answer: 'The complete assembly process typically takes 50-70 hours of work, depending on your experience level and access to tools. This breaks down as: Frame Assembly (8-12 hours), Honeycomb Panel Installation (10-14 hours), Cabin Installation (6-8 hours), Control System Installation (12-16 hours), Electrical Systems Integration (8-10 hours), and Final Assembly & Testing (10-12 hours).',
    category: 'Construction',
  },
  {
    id: 'faq-5',
    question: 'What are the primary safety considerations?',
    answer: 'Safety considerations include: high-voltage electrical systems (use extreme caution), proper structural integrity verification, comprehensive testing before operation, emergency power-down systems, pilot safety restraints, and proper training before flight operations. Always wear appropriate safety equipment, maintain detailed documentation, and never operate the platform without proper preparation and verification of all systems.',
    category: 'Safety',
  },
  {
    id: 'faq-6',
    question: 'What is the maximum altitude achievable?',
    answer: 'The maximum altitude depends on several factors including the electromagnetic system power, atmospheric conditions, and platform configuration. Based on Grebennikov\'s documented flights, the platform can achieve altitudes of several hundred meters. However, altitude is limited by the strength of the Cavity Structural Effect and the power available to the electromagnetic system. Proper calibration and tuning are essential for optimal performance.',
    category: 'Operation',
  },
  {
    id: 'faq-7',
    question: 'How is the platform controlled during flight?',
    answer: 'The platform is controlled through a joystick and rudder pedal system. The joystick controls vertical lift and forward/backward movement, while the rudder pedals control directional turning. The control system sends signals to the electromagnetic coil system, which modulates the Cavity Structural Effect to achieve the desired movement. Sensor feedback provides real-time information about platform attitude and altitude.',
    category: 'Operation',
  },
  {
    id: 'faq-8',
    question: 'What are the legal restrictions on operating the platform?',
    answer: 'Legal restrictions vary by country and jurisdiction. In most countries, aircraft require certification and licensing for operation. The Grebennikov platform may be classified as an experimental aircraft or ultralight vehicle, depending on local regulations. Before operating, consult with aviation authorities in your jurisdiction. Documentation and compliance with local regulations are essential.',
    category: 'Legal',
  },
  {
    id: 'faq-9',
    question: 'Can the platform be modified or customized?',
    answer: 'Yes, the platform can be modified, but modifications must be carefully planned to maintain structural integrity and proper functioning of the Cavity Structural Effect. Any modifications should be documented and tested thoroughly. Changes to the honeycomb panel configuration, electromagnetic system, or structural components may affect performance and must be verified through testing.',
    category: 'Maintenance',
  },
  {
    id: 'faq-10',
    question: 'What maintenance is required?',
    answer: 'Regular maintenance includes: inspection of structural components for cracks or damage, verification of all fastener tightness, testing of electrical systems and sensors, inspection of honeycomb panels for delamination, and calibration of control systems. Detailed maintenance logs should be maintained. After each flight, perform a post-flight inspection to identify any issues.',
    category: 'Maintenance',
  },
  {
    id: 'faq-11',
    question: 'How do I troubleshoot common issues?',
    answer: 'Common issues and troubleshooting: No lift - verify electromagnetic coil power, check frequency generator operation, inspect honeycomb panels for damage. Unstable flight - check sensor calibration, verify control system response, inspect for structural damage. Instrument malfunction - verify electrical connections, test sensor operation, check display circuits. Refer to the Testing & Calibration section for detailed troubleshooting procedures.',
    category: 'Troubleshooting',
  },
  {
    id: 'faq-12',
    question: 'What is the expected flight duration?',
    answer: 'Flight duration depends on power system capacity and energy consumption. With a typical power supply system, flight duration can range from 30 minutes to several hours, depending on operational parameters. Factors affecting duration include altitude, speed, electromagnetic system power level, and battery capacity. Proper power management and monitoring are essential for safe operation.',
    category: 'Operation',
  },
  {
    id: 'faq-13',
    question: 'Are there alternative designs or configurations?',
    answer: 'Yes, the Grebennikov platform design can be adapted in various ways. Alternative configurations include different honeycomb panel arrangements, varying electromagnetic coil configurations, and different power supply systems. However, any significant changes should be carefully analyzed to ensure they maintain the Cavity Structural Effect principles. Experimentation and testing are essential when exploring alternative designs.',
    category: 'Design',
  },
];
