import React, { useState } from 'react';
import { BookOpen, CheckCircle, AlertCircle, FileText, ShoppingCart, Wrench } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';

interface BOMItem {
  id: string;
  category: string;
  component: string;
  specification: string;
  quantity: number;
  price: number;
  supplier: string;
  link?: string;
}

interface ChecklistItem {
  id: string;
  task: string;
  category: string;
  duration: string;
  completed: boolean;
}

export function MaintenanceGuide() {
  const [bomItems] = useState<BOMItem[]>([
    {
      id: '1.1',
      category: 'Electrode System',
      component: 'Tungsten Wire',
      specification: 'Ø 0.5 mm, 99.95% purity, 100 m',
      quantity: 1,
      price: 45,
      supplier: 'McMaster-Carr',
      link: 'https://www.mcmaster.com',
    },
    {
      id: '1.2',
      category: 'Electrode System',
      component: 'Ceramic Substrate',
      specification: 'Al₂O₃, 150×50×3 cm, >150 kV/mm',
      quantity: 1,
      price: 35,
      supplier: 'CoorsTek',
      link: 'https://www.coorstek.com',
    },
    {
      id: '2.1',
      category: 'Power Electronics',
      component: 'GaN Transistor',
      specification: 'GS66508B (650V, 30A)',
      quantity: 20,
      price: 170,
      supplier: 'Digi-Key',
      link: 'https://www.digikey.com',
    },
    {
      id: '2.2',
      category: 'Power Electronics',
      component: 'Resonant Transformer',
      specification: '48V→4800V, 75 kHz, 100:1',
      quantity: 10,
      price: 650,
      supplier: 'Würth Elektronik',
      link: 'https://www.we-online.com',
    },
    {
      id: '3.1',
      category: 'Control System',
      component: 'Microcontroller',
      specification: 'STM32H745ZI, 480 MHz, 2-core',
      quantity: 1,
      price: 18,
      supplier: 'STMicroelectronics',
      link: 'https://www.st.com',
    },
    {
      id: '3.2',
      category: 'Control System',
      component: 'IMU Sensor',
      specification: 'MPU-9250 (9-DOF)',
      quantity: 1,
      price: 12,
      supplier: 'Adafruit',
      link: 'https://www.adafruit.com',
    },
    {
      id: '4.1',
      category: 'Power Supply',
      component: 'Li-Po Battery',
      specification: '48V, 50Ah, 2400 Wh, 5C',
      quantity: 2,
      price: 700,
      supplier: 'Turck',
      link: 'https://www.turck.com',
    },
    {
      id: '5.1',
      category: 'Structure',
      component: 'Carbon Fiber',
      specification: '3K, 200 g/m², 1×1 m',
      quantity: 2,
      price: 90,
      supplier: 'Hexcel',
      link: 'https://www.hexcel.com',
    },
  ]);

  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    {
      id: '1',
      task: 'Inspect all electrical connections for damage',
      category: 'Pre-Startup',
      duration: '15 min',
      completed: false,
    },
    {
      id: '2',
      task: 'Test isolation between +4800V and ground (>10 MΩ)',
      category: 'Pre-Startup',
      duration: '10 min',
      completed: false,
    },
    {
      id: '3',
      task: 'Verify battery voltage (48V ±2%)',
      category: 'Pre-Startup',
      duration: '5 min',
      completed: false,
    },
    {
      id: '4',
      task: 'Calibrate IMU sensor (level platform)',
      category: 'Pre-Startup',
      duration: '20 min',
      completed: false,
    },
    {
      id: '5',
      task: 'Check ozone filter status',
      category: 'Pre-Startup',
      duration: '5 min',
      completed: false,
    },
    {
      id: '6',
      task: 'Verify all 10 inverter modules at 50% PWM',
      category: 'Startup Test',
      duration: '30 min',
      completed: false,
    },
    {
      id: '7',
      task: 'Monitor temperature during 5-minute test run',
      category: 'Startup Test',
      duration: '5 min',
      completed: false,
    },
    {
      id: '8',
      task: 'Clean electrode matrix (compressed air)',
      category: 'Weekly Maintenance',
      duration: '30 min',
      completed: false,
    },
    {
      id: '9',
      task: 'Check inverter heatsink thermal paste',
      category: 'Monthly Maintenance',
      duration: '45 min',
      completed: false,
    },
    {
      id: '10',
      task: 'Inspect wiring for oxidation or damage',
      category: 'Monthly Maintenance',
      duration: '30 min',
      completed: false,
    },
  ]);

  const toggleChecklistItem = (id: string) => {
    setChecklist(prev =>
      prev.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const totalBOMCost = bomItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const completedTasks = checklist.filter(item => item.completed).length;

  return (
    <div className="space-y-6">
      <Tabs defaultValue="bom" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-slate-900 border border-slate-700">
          <TabsTrigger value="bom" className="data-[state=active]:bg-cyan-900 data-[state=active]:text-cyan-300">
            BOM
          </TabsTrigger>
          <TabsTrigger value="assembly" className="data-[state=active]:bg-cyan-900 data-[state=active]:text-cyan-300">
            Assembly
          </TabsTrigger>
          <TabsTrigger value="checklist" className="data-[state=active]:bg-cyan-900 data-[state=active]:text-cyan-300">
            Checklist
          </TabsTrigger>
          <TabsTrigger value="safety" className="data-[state=active]:bg-cyan-900 data-[state=active]:text-cyan-300">
            Safety
          </TabsTrigger>
        </TabsList>

        {/* BOM Tab */}
        <TabsContent value="bom" className="space-y-4">
          <Card className="bg-slate-900 border-slate-700">
            <CardHeader>
              <CardTitle className="text-lg font-mono text-cyan-400 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                BILL OF MATERIALS (BOM)
              </CardTitle>
              <CardDescription className="text-slate-400">
                Complete component list with suppliers and pricing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded border border-slate-700 bg-slate-800">
                  <div className="text-xs font-mono text-slate-400 mb-1">TOTAL ITEMS</div>
                  <div className="text-2xl font-bold text-cyan-400 font-mono">
                    {bomItems.length}
                  </div>
                </div>
                <div className="p-4 rounded border border-slate-700 bg-slate-800">
                  <div className="text-xs font-mono text-slate-400 mb-1">TOTAL QUANTITY</div>
                  <div className="text-2xl font-bold text-cyan-400 font-mono">
                    {bomItems.reduce((sum, item) => sum + item.quantity, 0)}
                  </div>
                </div>
                <div className="p-4 rounded border border-slate-700 bg-slate-800">
                  <div className="text-xs font-mono text-slate-400 mb-1">TOTAL COST</div>
                  <div className="text-2xl font-bold text-orange-400 font-mono">
                    ${totalBOMCost.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* BOM Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm font-mono">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-3 text-cyan-400">CATEGORY</th>
                      <th className="text-left py-3 px-3 text-cyan-400">COMPONENT</th>
                      <th className="text-left py-3 px-3 text-cyan-400">SPECIFICATION</th>
                      <th className="text-center py-3 px-3 text-cyan-400">QTY</th>
                      <th className="text-right py-3 px-3 text-cyan-400">PRICE</th>
                      <th className="text-left py-3 px-3 text-cyan-400">SUPPLIER</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bomItems.map((item) => (
                      <tr key={item.id} className="border-b border-slate-800 hover:bg-slate-800 transition-colors">
                        <td className="py-3 px-3">
                          <Badge className="bg-slate-700 text-slate-300 font-mono text-xs">
                            {item.category}
                          </Badge>
                        </td>
                        <td className="py-3 px-3 text-white">{item.component}</td>
                        <td className="py-3 px-3 text-slate-400 text-xs">{item.specification}</td>
                        <td className="py-3 px-3 text-center text-cyan-400">{item.quantity}</td>
                        <td className="py-3 px-3 text-right text-orange-400">
                          ${(item.price * item.quantity).toLocaleString()}
                        </td>
                        <td className="py-3 px-3">
                          {item.link ? (
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-cyan-400 hover:text-cyan-300 underline"
                            >
                              {item.supplier}
                            </a>
                          ) : (
                            <span className="text-slate-500">{item.supplier}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Assembly Tab */}
        <TabsContent value="assembly" className="space-y-4">
          <Card className="bg-slate-900 border-slate-700">
            <CardHeader>
              <CardTitle className="text-lg font-mono text-cyan-400 flex items-center gap-2">
                <Wrench className="w-5 h-5" />
                ASSEMBLY GUIDE
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Stage 1 */}
              <div className="border-l-4 border-cyan-500 pl-4">
                <h3 className="text-lg font-mono text-cyan-400 mb-2">Stage 1: Electrode Matrix Preparation</h3>
                <div className="space-y-2 text-sm text-slate-300">
                  <p>
                    <strong>Duration:</strong> 1-2 hours
                  </p>
                  <ol className="list-decimal list-inside space-y-1 ml-2">
                    <li>Clean ceramic substrate with isopropyl alcohol</li>
                    <li>Mark electrode positions using laser marker (2 cm spacing)</li>
                    <li>Drill 750 holes (Ø 0.6 mm) at 3000 rpm with water cooling</li>
                    <li>Clean all holes with compressed air (5 bar)</li>
                    <li>Inspect holes under microscope (10×)</li>
                  </ol>
                </div>
              </div>

              {/* Stage 2 */}
              <div className="border-l-4 border-cyan-500 pl-4">
                <h3 className="text-lg font-mono text-cyan-400 mb-2">Stage 2: Tungsten Needle Insertion</h3>
                <div className="space-y-2 text-sm text-slate-300">
                  <p>
                    <strong>Duration:</strong> 2-3 hours
                  </p>
                  <ol className="list-decimal list-inside space-y-1 ml-2">
                    <li>Cut tungsten wire into 5 cm segments</li>
                    <li>Sharpen each needle to 30° angle using diamond wheel</li>
                    <li>Insert needles to 2 cm depth using precision jig</li>
                    <li>Verify depth with caliper (±0.2 cm tolerance)</li>
                    <li>Check needle spacing (2 cm minimum)</li>
                  </ol>
                </div>
              </div>

              {/* Stage 3 */}
              <div className="border-l-4 border-cyan-500 pl-4">
                <h3 className="text-lg font-mono text-cyan-400 mb-2">Stage 3: Epoxy Fixation & Isolation</h3>
                <div className="space-y-2 text-sm text-slate-300">
                  <p>
                    <strong>Duration:</strong> 24 hours (curing)
                  </p>
                  <ol className="list-decimal list-inside space-y-1 ml-2">
                    <li>Mix epoxy compound (Dow Corning 1-2331) 1:1 ratio</li>
                    <li>Degas in vacuum (0.1 bar, 10 min)</li>
                    <li>Apply 0.5 ml epoxy per needle</li>
                    <li>Cure at room temperature 24 hours</li>
                    <li>Apply 2 mm epoxy isolation layer</li>
                    <li>Apply 0.5 mm PTFE film</li>
                    <li>Test isolation at 6 kV (Fluke 1507)</li>
                  </ol>
                </div>
              </div>

              {/* Stage 4 */}
              <div className="border-l-4 border-cyan-500 pl-4">
                <h3 className="text-lg font-mono text-cyan-400 mb-2">Stage 4: Collector Installation & Grounding</h3>
                <div className="space-y-2 text-sm text-slate-300">
                  <p>
                    <strong>Duration:</strong> 1 hour
                  </p>
                  <ol className="list-decimal list-inside space-y-1 ml-2">
                    <li>Solder copper collector (+4800V) to substrate top</li>
                    <li>Solder copper mesh (ground) to substrate bottom</li>
                    <li>Verify electrical connections (resistance &lt;1 Ω)</li>
                    <li>Install Faraday cage (copper mesh) 1 cm above needles</li>
                  </ol>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Checklist Tab */}
        <TabsContent value="checklist" className="space-y-4">
          <Card className="bg-slate-900 border-slate-700">
            <CardHeader>
              <CardTitle className="text-lg font-mono text-cyan-400 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                PRE-STARTUP CHECKLIST
              </CardTitle>
              <CardDescription className="text-slate-400">
                {completedTasks}/{checklist.length} tasks completed
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Progress Bar */}
              <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-green-500 h-3 rounded-full transition-all"
                  style={{ width: `${(completedTasks / checklist.length) * 100}%` }}
                />
              </div>

              {/* Grouped Checklist */}
              <div className="space-y-4">
                {['Pre-Startup', 'Startup Test', 'Weekly Maintenance', 'Monthly Maintenance'].map((category) => {
                  const items = checklist.filter(item => item.category === category);
                  const completed = items.filter(item => item.completed).length;

                  return (
                    <div key={category} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="font-mono text-sm text-cyan-400">
                          {category.toUpperCase()}
                        </h3>
                        <Badge className="bg-slate-700 text-slate-300 font-mono text-xs">
                          {completed}/{items.length}
                        </Badge>
                      </div>

                      <div className="space-y-2 ml-2">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            className={`p-3 rounded border flex items-start gap-3 cursor-pointer transition-all ${
                              item.completed
                                ? 'border-green-700 bg-green-950'
                                : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                            }`}
                            onClick={() => toggleChecklistItem(item.id)}
                          >
                            <Checkbox
                              checked={item.completed}
                              onChange={() => toggleChecklistItem(item.id)}
                              className="mt-1"
                            />
                            <div className="flex-1">
                              <div className={`font-mono text-sm ${item.completed ? 'text-green-300 line-through' : 'text-white'}`}>
                                {item.task}
                              </div>
                              <div className="text-xs text-slate-400 mt-1">
                                Duration: {item.duration}
                              </div>
                            </div>
                            {item.completed && (
                              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Safety Tab */}
        <TabsContent value="safety" className="space-y-4">
          <Card className="bg-slate-900 border-slate-700">
            <CardHeader>
              <CardTitle className="text-lg font-mono text-cyan-400 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                SAFETY PROTOCOLS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* High Voltage Safety */}
              <div className="p-4 rounded border-l-4 border-red-500 bg-red-950 border border-red-700">
                <h3 className="font-mono text-red-300 font-bold mb-2">⚡ HIGH VOLTAGE HAZARD (4800V)</h3>
                <ul className="text-sm text-red-200 space-y-1 list-disc list-inside">
                  <li>Always wear Class 2 dielectric gloves (17 kV rated)</li>
                  <li>Use insulated tools only</li>
                  <li>Never touch electrode matrix during operation</li>
                  <li>Keep work area dry and properly grounded</li>
                  <li>Use high-voltage probe for measurements</li>
                  <li>Discharge capacitors before maintenance (1 MΩ resistor)</li>
                </ul>
              </div>

              {/* Ozone Safety */}
              <div className="p-4 rounded border-l-4 border-yellow-500 bg-yellow-950 border border-yellow-700">
                <h3 className="font-mono text-yellow-300 font-bold mb-2">💨 OZONE HAZARD</h3>
                <ul className="text-sm text-yellow-200 space-y-1 list-disc list-inside">
                  <li>Maintain ozone level &lt;5 ppm (OSHA limit)</li>
                  <li>Ensure proper ventilation (10 air changes/hour)</li>
                  <li>Use activated carbon filter during operation</li>
                  <li>Monitor ozone with calibrated detector</li>
                  <li>Wear respiratory protection if level &gt;2 ppm</li>
                </ul>
              </div>

              {/* Battery Safety */}
              <div className="p-4 rounded border-l-4 border-orange-500 bg-orange-950 border border-orange-700">
                <h3 className="font-mono text-orange-300 font-bold mb-2">🔋 BATTERY HAZARD</h3>
                <ul className="text-sm text-orange-200 space-y-1 list-disc list-inside">
                  <li>Li-Po batteries can catch fire if damaged</li>
                  <li>Never short-circuit battery terminals</li>
                  <li>Store batteries in fireproof container</li>
                  <li>Charge only with approved BMS charger</li>
                  <li>Monitor temperature during charging</li>
                  <li>Dispose of damaged batteries properly</li>
                </ul>
              </div>

              {/* Emergency Procedures */}
              <div className="p-4 rounded border-l-4 border-cyan-500 bg-cyan-950 border border-cyan-700">
                <h3 className="font-mono text-cyan-300 font-bold mb-2">🚨 EMERGENCY PROCEDURES</h3>
                <div className="text-sm text-cyan-200 space-y-2">
                  <p>
                    <strong>In case of electrical fire:</strong>
                  </p>
                  <ol className="list-decimal list-inside ml-2 space-y-1">
                    <li>Press E-Stop button immediately</li>
                    <li>Use Class C fire extinguisher (CO₂ or dry powder)</li>
                    <li>Do NOT use water on electrical fire</li>
                    <li>Evacuate area if fire spreads</li>
                  </ol>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
