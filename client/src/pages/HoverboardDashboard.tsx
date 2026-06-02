import React, { useState, useEffect } from 'react';
import { AlertCircle, Zap, Thermometer, Wind, Battery, AlertTriangle } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { ControlPanel } from './ControlPanel';
import { MaintenanceGuide } from './MaintenanceGuide';
import { SafetyWarnings } from './SafetyWarnings';
import { WebSocketManager } from '@/lib/websocket';

interface TelemetryData {
  timestamp: number;
  batteryVoltage: number;
  batteryCurrent: number;
  batteryTemp: number;
  batterySOC: number;
  inverterTemps: number[];
  inverterCurrents: number[];
  thrust: number;
  roll: number;
  pitch: number;
  yaw: number;
  ozoneLevelPPM: number;
  systemStatus: 'idle' | 'running' | 'error' | 'shutdown';
}

interface HistoricalData {
  time: string;
  batterySOC: number;
  avgInverterTemp: number;
  thrust: number;
  roll: number;
  pitch: number;
}

export function HoverboardDashboard() {
  const [telemetry, setTelemetry] = useState<TelemetryData>({
    timestamp: Date.now(),
    batteryVoltage: 48.0,
    batteryCurrent: 0,
    batteryTemp: 25,
    batterySOC: 100,
    inverterTemps: Array(10).fill(35),
    inverterCurrents: Array(10).fill(0),
    thrust: 0,
    roll: 0,
    pitch: 0,
    yaw: 0,
    ozoneLevelPPM: 0.5,
    systemStatus: 'idle',
  });

  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([
    { time: '00:00', batterySOC: 100, avgInverterTemp: 35, thrust: 0, roll: 0, pitch: 0 },
    { time: '00:05', batterySOC: 98, avgInverterTemp: 36, thrust: 10, roll: 2, pitch: 1 },
    { time: '00:10', batterySOC: 95, avgInverterTemp: 38, thrust: 25, roll: 5, pitch: 3 },
    { time: '00:15', batterySOC: 92, avgInverterTemp: 42, thrust: 50, roll: 8, pitch: 6 },
    { time: '00:20', batterySOC: 88, avgInverterTemp: 45, thrust: 75, roll: 10, pitch: 8 },
  ]);

  const [activeTab, setActiveTab] = useState('dashboard');

  // WebSocket connection simulation
  useEffect(() => {
    const wsManager = new WebSocketManager('ws://localhost:8080');
    
    wsManager.on('telemetry', (data: Partial<TelemetryData>) => {
      setTelemetry(prev => ({
        ...prev,
        ...data,
        timestamp: Date.now(),
      }));
    });

    wsManager.connect();

    return () => {
      wsManager.disconnect();
    };
  }, []);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        ...prev,
        batterySOC: Math.max(0, prev.batterySOC - Math.random() * 0.5),
        batteryTemp: 25 + Math.random() * 10,
        inverterTemps: prev.inverterTemps.map(() => 35 + Math.random() * 15),
        thrust: Math.random() * 100,
        roll: Math.sin(Date.now() / 5000) * 15,
        pitch: Math.cos(Date.now() / 5000) * 15,
        ozoneLevelPPM: 0.5 + Math.random() * 2,
      }));

      setHistoricalData(prev => {
        const newData = [...prev.slice(-19)];
        const now = new Date();
        newData.push({
          time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
          batterySOC: telemetry.batterySOC,
          avgInverterTemp: telemetry.inverterTemps.reduce((a, b) => a + b, 0) / telemetry.inverterTemps.length,
          thrust: telemetry.thrust,
          roll: telemetry.roll,
          pitch: telemetry.pitch,
        });
        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [telemetry.batterySOC, telemetry.inverterTemps, telemetry.thrust, telemetry.roll, telemetry.pitch]);

  const getStatusColor = (value: number, min: number, max: number, warning: number) => {
    if (value < min || value > max) return 'text-red-500';
    if (value > warning) return 'text-yellow-500';
    return 'text-green-500';
  };

  const maxInverterTemp = Math.max(...telemetry.inverterTemps);
  const avgInverterTemp = telemetry.inverterTemps.reduce((a, b) => a + b, 0) / telemetry.inverterTemps.length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-cyan-400 font-mono">ION HOVERBOARD CONTROL SYSTEM</h1>
            <p className="text-slate-400 text-sm mt-1">Real-time Telemetry & Management Interface</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-mono font-bold text-cyan-400">
              {new Date().toLocaleTimeString()}
            </div>
            <Badge 
              className={`mt-2 font-mono ${
                telemetry.systemStatus === 'running' 
                  ? 'bg-green-900 text-green-300' 
                  : telemetry.systemStatus === 'error'
                  ? 'bg-red-900 text-red-300'
                  : 'bg-slate-700 text-slate-300'
              }`}
            >
              {telemetry.systemStatus.toUpperCase()}
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-slate-900 border border-slate-700 mb-6">
          <TabsTrigger value="dashboard" className="data-[state=active]:bg-cyan-900 data-[state=active]:text-cyan-300">
            Dashboard
          </TabsTrigger>
          <TabsTrigger value="control" className="data-[state=active]:bg-cyan-900 data-[state=active]:text-cyan-300">
            Control Panel
          </TabsTrigger>
          <TabsTrigger value="maintenance" className="data-[state=active]:bg-cyan-900 data-[state=active]:text-cyan-300">
            Maintenance
          </TabsTrigger>
          <TabsTrigger value="safety" className="data-[state=active]:bg-cyan-900 data-[state=active]:text-cyan-300">
            Safety
          </TabsTrigger>
        </TabsList>

        {/* Dashboard Tab */}
        <TabsContent value="dashboard" className="space-y-6">
          {/* Critical Status Bar */}
          <SafetyWarnings telemetry={telemetry} />

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Battery Status */}
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-mono text-cyan-400 flex items-center gap-2">
                  <Battery className="w-4 h-4" />
                  BATTERY
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-2xl font-bold text-white font-mono">
                  {telemetry.batterySOC.toFixed(1)}%
                </div>
                <div className="text-xs text-slate-400 space-y-1">
                  <div>Voltage: {telemetry.batteryVoltage.toFixed(2)}V</div>
                  <div>Current: {telemetry.batteryCurrent.toFixed(1)}A</div>
                  <div className={`${getStatusColor(telemetry.batteryTemp, 0, 60, 50)}`}>
                    Temp: {telemetry.batteryTemp.toFixed(1)}°C
                  </div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${telemetry.batterySOC}%` }}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Inverter Temperature */}
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-mono text-cyan-400 flex items-center gap-2">
                  <Thermometer className="w-4 h-4" />
                  INVERTERS
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className={`text-2xl font-bold font-mono ${getStatusColor(maxInverterTemp, 0, 70, 60)}`}>
                  {maxInverterTemp.toFixed(1)}°C
                </div>
                <div className="text-xs text-slate-400">
                  <div>Max: {maxInverterTemp.toFixed(1)}°C</div>
                  <div>Avg: {avgInverterTemp.toFixed(1)}°C</div>
                  <div>Modules: 10</div>
                </div>
                <div className="flex gap-1 mt-2">
                  {telemetry.inverterTemps.slice(0, 5).map((temp, i) => (
                    <div 
                      key={i}
                      className="flex-1 h-2 rounded-full bg-slate-700"
                      style={{
                        backgroundColor: temp > 60 ? '#ef4444' : temp > 50 ? '#eab308' : '#10b981'
                      }}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Thrust */}
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-mono text-cyan-400 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  THRUST
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-2xl font-bold text-white font-mono">
                  {telemetry.thrust.toFixed(1)}%
                </div>
                <div className="text-xs text-slate-400 space-y-1">
                  <div>Output: {(telemetry.thrust * 1.5).toFixed(0)}N</div>
                  <div>Frequency: 75 kHz</div>
                  <div>Modules: 10</div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all"
                    style={{ width: `${telemetry.thrust}%` }}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Ozone Level */}
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-mono text-cyan-400 flex items-center gap-2">
                  <Wind className="w-4 h-4" />
                  OZONE
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className={`text-2xl font-bold font-mono ${
                  telemetry.ozoneLevelPPM > 5 ? 'text-red-500' : 
                  telemetry.ozoneLevelPPM > 2 ? 'text-yellow-500' : 
                  'text-green-500'
                }`}>
                  {telemetry.ozoneLevelPPM.toFixed(2)} ppm
                </div>
                <div className="text-xs text-slate-400">
                  <div>Limit: 5 ppm</div>
                  <div>Filter: Active</div>
                  <div>Status: {telemetry.ozoneLevelPPM > 5 ? 'CRITICAL' : 'NORMAL'}</div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2 mt-2">
                  <div 
                    className={`h-2 rounded-full transition-all ${
                      telemetry.ozoneLevelPPM > 5 ? 'bg-red-500' :
                      telemetry.ozoneLevelPPM > 2 ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(telemetry.ozoneLevelPPM / 5 * 100, 100)}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Orientation Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-mono text-cyan-400">ROLL (X-AXIS)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white font-mono">
                  {telemetry.roll.toFixed(1)}°
                </div>
                <div className="text-xs text-slate-400 mt-2">Target: 0° | Range: ±30°</div>
                <div className="mt-3 relative h-8 bg-slate-800 rounded border border-slate-700">
                  <div 
                    className="absolute top-0 h-full w-1 bg-cyan-500 rounded transition-all"
                    style={{ left: `calc(50% + ${(telemetry.roll / 30) * 45}%)` }}
                  />
                  <div className="absolute top-0 left-1/2 h-full w-0.5 bg-slate-600 transform -translate-x-1/2" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-mono text-cyan-400">PITCH (Y-AXIS)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white font-mono">
                  {telemetry.pitch.toFixed(1)}°
                </div>
                <div className="text-xs text-slate-400 mt-2">Target: 0° | Range: ±30°</div>
                <div className="mt-3 relative h-8 bg-slate-800 rounded border border-slate-700">
                  <div 
                    className="absolute top-0 h-full w-1 bg-cyan-500 rounded transition-all"
                    style={{ left: `calc(50% + ${(telemetry.pitch / 30) * 45}%)` }}
                  />
                  <div className="absolute top-0 left-1/2 h-full w-0.5 bg-slate-600 transform -translate-x-1/2" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-mono text-cyan-400">YAW (Z-AXIS)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white font-mono">
                  {telemetry.yaw.toFixed(1)}°
                </div>
                <div className="text-xs text-slate-400 mt-2">Target: 0° | Range: ±360°</div>
                <div className="mt-3 relative h-8 bg-slate-800 rounded border border-slate-700">
                  <div 
                    className="absolute top-0 h-full w-1 bg-cyan-500 rounded transition-all"
                    style={{ left: `calc(50% + ${(telemetry.yaw / 360) * 90}%)` }}
                  />
                  <div className="absolute top-0 left-1/2 h-full w-0.5 bg-slate-600 transform -translate-x-1/2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Battery & Temperature Chart */}
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <CardTitle className="text-sm font-mono text-cyan-400">BATTERY & TEMPERATURE TREND</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={historicalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="time" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                      labelStyle={{ color: '#e2e8f0' }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="batterySOC" 
                      stroke="#06b6d4" 
                      dot={false}
                      name="Battery SOC (%)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="avgInverterTemp" 
                      stroke="#f97316" 
                      dot={false}
                      name="Avg Inverter Temp (°C)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Thrust & Orientation Chart */}
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <CardTitle className="text-sm font-mono text-cyan-400">THRUST & ORIENTATION TREND</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={historicalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="time" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                      labelStyle={{ color: '#e2e8f0' }}
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="thrust" 
                      stroke="#ef4444" 
                      fill="#7f1d1d"
                      name="Thrust (%)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="roll" 
                      stroke="#06b6d4" 
                      dot={false}
                      name="Roll (°)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="pitch" 
                      stroke="#8b5cf6" 
                      dot={false}
                      name="Pitch (°)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Inverter Details */}
          <Card className="bg-slate-900 border-slate-700">
            <CardHeader>
              <CardTitle className="text-sm font-mono text-cyan-400">INVERTER MODULE STATUS (10x)</CardTitle>
              <CardDescription className="text-slate-400">Real-time temperature and current monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 gap-2">
                {telemetry.inverterTemps.map((temp, i) => (
                  <div 
                    key={i}
                    className="p-3 rounded border border-slate-700 bg-slate-800 text-center"
                  >
                    <div className="text-xs font-mono text-slate-400 mb-1">M{i + 1}</div>
                    <div className={`text-lg font-bold font-mono ${
                      temp > 60 ? 'text-red-500' : 
                      temp > 50 ? 'text-yellow-500' : 
                      'text-green-500'
                    }`}>
                      {temp.toFixed(0)}°
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {telemetry.inverterCurrents[i].toFixed(1)}A
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Control Panel Tab */}
        <TabsContent value="control">
          <ControlPanel telemetry={telemetry} />
        </TabsContent>

        {/* Maintenance Tab */}
        <TabsContent value="maintenance">
          <MaintenanceGuide />
        </TabsContent>

        {/* Safety Tab */}
        <TabsContent value="safety">
          <SafetyWarnings telemetry={telemetry} expanded />
        </TabsContent>
      </Tabs>
    </div>
  );
}
