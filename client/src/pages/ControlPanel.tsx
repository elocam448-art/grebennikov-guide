import React, { useState } from 'react';
import { Power, AlertTriangle, Zap, Sliders } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

interface ControlPanelProps {
  telemetry: any;
}

interface ModuleControl {
  id: number;
  pwm: number;
  enabled: boolean;
  frequency: number;
}

export function ControlPanel({ telemetry }: ControlPanelProps) {
  const [systemRunning, setSystemRunning] = useState(false);
  const [modules, setModules] = useState<ModuleControl[]>(
    Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      pwm: 50,
      enabled: false,
      frequency: 75000,
    }))
  );

  const [emergencyStop, setEmergencyStop] = useState(false);

  const handleSystemStart = () => {
    if (!emergencyStop) {
      setSystemRunning(true);
      setModules(prev => prev.map(m => ({ ...m, enabled: true })));
    }
  };

  const handleSystemStop = () => {
    setSystemRunning(false);
    setModules(prev => prev.map(m => ({ ...m, enabled: false, pwm: 50 })));
  };

  const handleEmergencyStop = () => {
    setEmergencyStop(true);
    setSystemRunning(false);
    setModules(prev => prev.map(m => ({ ...m, enabled: false, pwm: 50 })));
  };

  const handleModulePWM = (moduleId: number, value: number) => {
    setModules(prev =>
      prev.map(m =>
        m.id === moduleId ? { ...m, pwm: value } : m
      )
    );
  };

  const handleModuleToggle = (moduleId: number) => {
    if (systemRunning) {
      setModules(prev =>
        prev.map(m =>
          m.id === moduleId ? { ...m, enabled: !m.enabled } : m
        )
      );
    }
  };

  const totalThrust = modules.reduce((sum, m) => sum + (m.enabled ? m.pwm : 0), 0) / 10;

  return (
    <div className="space-y-6">
      {/* Emergency Stop Alert */}
      {emergencyStop && (
        <Alert className="bg-red-950 border-red-700">
          <AlertTriangle className="h-4 w-4 text-red-500" />
          <AlertDescription className="text-red-300">
            EMERGENCY STOP ACTIVATED - System is in safe shutdown mode. Press "Reset E-Stop" to resume operations.
          </AlertDescription>
        </Alert>
      )}

      {/* System Control Panel */}
      <Card className="bg-slate-900 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg font-mono text-cyan-400 flex items-center gap-2">
            <Power className="w-5 h-5" />
            SYSTEM CONTROL
          </CardTitle>
          <CardDescription className="text-slate-400">Main power and operational controls</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* System Status */}
            <div className="p-4 rounded border border-slate-700 bg-slate-800">
              <div className="text-xs font-mono text-slate-400 mb-2">SYSTEM STATUS</div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${systemRunning ? 'bg-green-500 animate-pulse' : 'bg-slate-600'}`} />
                <span className="font-mono text-sm">
                  {systemRunning ? 'RUNNING' : 'IDLE'}
                </span>
              </div>
            </div>

            {/* Total Thrust */}
            <div className="p-4 rounded border border-slate-700 bg-slate-800">
              <div className="text-xs font-mono text-slate-400 mb-2">TOTAL THRUST</div>
              <div className="text-2xl font-bold text-orange-400 font-mono">
                {totalThrust.toFixed(1)}%
              </div>
            </div>

            {/* Active Modules */}
            <div className="p-4 rounded border border-slate-700 bg-slate-800">
              <div className="text-xs font-mono text-slate-400 mb-2">ACTIVE MODULES</div>
              <div className="text-2xl font-bold text-cyan-400 font-mono">
                {modules.filter(m => m.enabled).length}/10
              </div>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Button
              onClick={handleSystemStart}
              disabled={systemRunning || emergencyStop}
              className="bg-green-700 hover:bg-green-600 text-white font-mono h-12"
            >
              <Power className="w-4 h-4 mr-2" />
              START SYSTEM
            </Button>

            <Button
              onClick={handleSystemStop}
              disabled={!systemRunning}
              className="bg-yellow-700 hover:bg-yellow-600 text-white font-mono h-12"
            >
              <Power className="w-4 h-4 mr-2" />
              STOP SYSTEM
            </Button>

            <Button
              onClick={handleEmergencyStop}
              className="bg-red-700 hover:bg-red-600 text-white font-mono h-12 animate-pulse"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              E-STOP
            </Button>
          </div>

          {emergencyStop && (
            <Button
              onClick={() => setEmergencyStop(false)}
              className="w-full bg-slate-700 hover:bg-slate-600 text-white font-mono"
            >
              RESET E-STOP
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Module Control Panel */}
      <Card className="bg-slate-900 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg font-mono text-cyan-400 flex items-center gap-2">
            <Sliders className="w-5 h-5" />
            MODULE PWM CONTROL
          </CardTitle>
          <CardDescription className="text-slate-400">
            Adjust power output for each inverter module (50-100%)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!systemRunning && (
            <Alert className="mb-4 bg-slate-800 border-slate-700">
              <AlertDescription className="text-slate-300">
                System must be running to adjust module PWM. Start the system first.
              </AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {modules.map((module) => (
              <div
                key={module.id}
                className={`p-4 rounded border transition-all ${
                  module.enabled
                    ? 'border-cyan-500 bg-slate-800 shadow-lg shadow-cyan-500/20'
                    : 'border-slate-700 bg-slate-900'
                }`}
              >
                {/* Module Header */}
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-sm font-bold text-cyan-400">M{module.id}</span>
                  <Badge
                    className={`font-mono text-xs ${
                      module.enabled
                        ? 'bg-green-900 text-green-300'
                        : 'bg-slate-700 text-slate-400'
                    }`}
                  >
                    {module.enabled ? 'ON' : 'OFF'}
                  </Badge>
                </div>

                {/* PWM Display */}
                <div className="text-2xl font-bold text-white font-mono mb-3">
                  {module.pwm}%
                </div>

                {/* PWM Slider */}
                <div className="space-y-2">
                  <Slider
                    value={[module.pwm]}
                    onValueChange={(value) => handleModulePWM(module.id, value[0])}
                    min={50}
                    max={100}
                    step={1}
                    disabled={!systemRunning || !module.enabled}
                    className="w-full"
                  />
                  <div className="text-xs text-slate-400 text-center">
                    {module.frequency / 1000} kHz
                  </div>
                </div>

                {/* Toggle Button */}
                <Button
                  onClick={() => handleModuleToggle(module.id)}
                  disabled={!systemRunning}
                  size="sm"
                  className={`w-full mt-3 font-mono text-xs ${
                    module.enabled
                      ? 'bg-cyan-700 hover:bg-cyan-600'
                      : 'bg-slate-700 hover:bg-slate-600'
                  }`}
                >
                  {module.enabled ? 'DISABLE' : 'ENABLE'}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Advanced Controls */}
      <Card className="bg-slate-900 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg font-mono text-cyan-400 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            ADVANCED CONTROLS
          </CardTitle>
          <CardDescription className="text-slate-400">Synchronization and frequency tuning</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Frequency Sync */}
            <div className="p-4 rounded border border-slate-700 bg-slate-800">
              <div className="text-sm font-mono text-cyan-400 mb-3">FREQUENCY SYNCHRONIZATION</div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Target Frequency:</span>
                  <span className="font-mono">75.000 kHz</span>
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Phase Alignment:</span>
                  <span className="font-mono text-green-400">0° (LOCKED)</span>
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Sync Error:</span>
                  <span className="font-mono text-green-400">&lt;0.1%</span>
                </div>
              </div>
              <Button
                disabled={!systemRunning}
                className="w-full mt-3 bg-slate-700 hover:bg-slate-600 font-mono text-xs"
              >
                RESYNC ALL MODULES
              </Button>
            </div>

            {/* Safety Limits */}
            <div className="p-4 rounded border border-slate-700 bg-slate-800">
              <div className="text-sm font-mono text-cyan-400 mb-3">SAFETY LIMITS</div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Max Inverter Temp:</span>
                  <span className="font-mono">70°C</span>
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Max Battery Current:</span>
                  <span className="font-mono">200 A</span>
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Max Ozone Level:</span>
                  <span className="font-mono">5 ppm</span>
                </div>
              </div>
              <Button
                disabled={!systemRunning}
                className="w-full mt-3 bg-slate-700 hover:bg-slate-600 font-mono text-xs"
              >
                VIEW DETAILED LIMITS
              </Button>
            </div>
          </div>

          {/* Thrust Profile */}
          <div className="p-4 rounded border border-slate-700 bg-slate-800">
            <div className="text-sm font-mono text-cyan-400 mb-3">THRUST PROFILE</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[
                { label: 'IDLE', value: 50 },
                { label: 'CRUISE', value: 65 },
                { label: 'SPORT', value: 80 },
                { label: 'MAX', value: 100 },
              ].map((profile) => (
                <Button
                  key={profile.label}
                  disabled={!systemRunning}
                  onClick={() => {
                    setModules(prev =>
                      prev.map(m => ({
                        ...m,
                        pwm: profile.value,
                        enabled: true,
                      }))
                    );
                  }}
                  className="bg-slate-700 hover:bg-slate-600 font-mono text-xs h-10"
                >
                  {profile.label}
                  <br />
                  {profile.value}%
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Module Status Summary */}
      <Card className="bg-slate-900 border-slate-700">
        <CardHeader>
          <CardTitle className="text-sm font-mono text-cyan-400">MODULE STATUS SUMMARY</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {modules.map((module) => (
              <div
                key={module.id}
                className={`p-3 rounded text-center text-xs font-mono ${
                  module.enabled
                    ? 'bg-green-900 text-green-300 border border-green-700'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
              >
                <div className="font-bold">M{module.id}</div>
                <div>{module.pwm}%</div>
                <div className="text-xs mt-1">
                  {module.enabled ? '✓ ACTIVE' : '○ IDLE'}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
