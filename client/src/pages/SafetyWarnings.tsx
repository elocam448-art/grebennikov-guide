import React from 'react';
import { AlertTriangle, AlertCircle, CheckCircle, Zap, Thermometer, Wind, Battery } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

interface SafetyWarningsProps {
  telemetry: any;
  expanded?: boolean;
}

interface SafetyParameter {
  name: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  warning: number;
  critical: number;
  icon: React.ReactNode;
}

export function SafetyWarnings({ telemetry, expanded = false }: SafetyWarningsProps) {
  const parameters: SafetyParameter[] = [
    {
      name: 'Battery SOC',
      value: telemetry.batterySOC,
      unit: '%',
      min: 0,
      max: 100,
      warning: 20,
      critical: 5,
      icon: <Battery className="w-4 h-4" />,
    },
    {
      name: 'Battery Temperature',
      value: telemetry.batteryTemp,
      unit: '°C',
      min: 0,
      max: 60,
      warning: 50,
      critical: 60,
      icon: <Thermometer className="w-4 h-4" />,
    },
    {
      name: 'Max Inverter Temp',
      value: Math.max(...telemetry.inverterTemps),
      unit: '°C',
      min: 0,
      max: 70,
      warning: 60,
      critical: 70,
      icon: <Thermometer className="w-4 h-4" />,
    },
    {
      name: 'Ozone Level',
      value: telemetry.ozoneLevelPPM,
      unit: 'ppm',
      min: 0,
      max: 5,
      warning: 2,
      critical: 5,
      icon: <Wind className="w-4 h-4" />,
    },
    {
      name: 'System Voltage',
      value: telemetry.batteryVoltage,
      unit: 'V',
      min: 40,
      max: 52,
      warning: 42,
      critical: 40,
      icon: <Zap className="w-4 h-4" />,
    },
  ];

  const getStatus = (param: SafetyParameter) => {
    if (param.value <= param.critical || param.value >= param.critical) {
      return 'critical';
    }
    if (param.value <= param.warning || param.value >= param.warning) {
      return 'warning';
    }
    return 'normal';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical':
        return 'text-red-500';
      case 'warning':
        return 'text-yellow-500';
      default:
        return 'text-green-500';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'critical':
        return 'bg-red-950 border-red-700';
      case 'warning':
        return 'bg-yellow-950 border-yellow-700';
      default:
        return 'bg-green-950 border-green-700';
    }
  };

  const criticalCount = parameters.filter(p => getStatus(p) === 'critical').length;
  const warningCount = parameters.filter(p => getStatus(p) === 'warning').length;

  // Compact view
  if (!expanded) {
    return (
      <div className="space-y-3">
        {/* Critical Alert Bar */}
        {criticalCount > 0 && (
          <Alert className="bg-red-950 border-red-700 animate-pulse">
            <AlertTriangle className="h-4 w-4 text-red-500" />
            <AlertDescription className="text-red-300 font-mono">
              ⚠️ CRITICAL: {criticalCount} parameter(s) out of safe range - Immediate action required
            </AlertDescription>
          </Alert>
        )}

        {/* Warning Alert Bar */}
        {warningCount > 0 && criticalCount === 0 && (
          <Alert className="bg-yellow-950 border-yellow-700">
            <AlertCircle className="h-4 w-4 text-yellow-500" />
            <AlertDescription className="text-yellow-300 font-mono">
              ⚠ WARNING: {warningCount} parameter(s) approaching limits - Monitor closely
            </AlertDescription>
          </Alert>
        )}

        {/* All Normal */}
        {criticalCount === 0 && warningCount === 0 && (
          <Alert className="bg-green-950 border-green-700">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <AlertDescription className="text-green-300 font-mono">
              ✓ ALL SYSTEMS NORMAL - All parameters within safe operating range
            </AlertDescription>
          </Alert>
        )}

        {/* Quick Status Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {parameters.map((param) => {
            const status = getStatus(param);
            return (
              <div
                key={param.name}
                className={`p-3 rounded border text-center text-xs font-mono ${getStatusBg(status)}`}
              >
                <div className="flex justify-center mb-1">{param.icon}</div>
                <div className="text-slate-300 text-xs mb-1">{param.name}</div>
                <div className={`text-lg font-bold ${getStatusColor(status)}`}>
                  {param.value.toFixed(1)}{param.unit}
                </div>
                <div className="text-slate-500 text-xs mt-1">
                  {status === 'critical' && '🔴 CRITICAL'}
                  {status === 'warning' && '🟡 WARNING'}
                  {status === 'normal' && '🟢 OK'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Expanded view
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-red-950 border-red-700">
          <CardContent className="pt-6">
            <div className="text-center">
              <AlertTriangle className="w-8 h-8 text-red-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-red-300">{criticalCount}</div>
              <div className="text-sm text-red-400 font-mono">CRITICAL ALERTS</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-yellow-950 border-yellow-700">
          <CardContent className="pt-6">
            <div className="text-center">
              <AlertCircle className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-yellow-300">{warningCount}</div>
              <div className="text-sm text-yellow-400 font-mono">WARNINGS</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-950 border-green-700">
          <CardContent className="pt-6">
            <div className="text-center">
              <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-green-300">
                {parameters.filter(p => getStatus(p) === 'normal').length}
              </div>
              <div className="text-sm text-green-400 font-mono">NORMAL</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Parameters */}
      <Card className="bg-slate-900 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg font-mono text-cyan-400">SAFETY PARAMETER DETAILS</CardTitle>
          <CardDescription className="text-slate-400">Real-time monitoring of critical system parameters</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {parameters.map((param) => {
            const status = getStatus(param);
            const percentage = Math.max(0, Math.min(100, ((param.value - param.min) / (param.max - param.min)) * 100));

            return (
              <div
                key={param.name}
                className={`p-4 rounded border ${getStatusBg(status)} transition-all`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={getStatusColor(status)}>{param.icon}</div>
                    <div>
                      <div className="font-mono font-bold text-white">{param.name}</div>
                      <div className="text-xs text-slate-400">
                        Range: {param.min} - {param.max} {param.unit}
                      </div>
                    </div>
                  </div>
                  <Badge
                    className={`font-mono text-sm ${
                      status === 'critical'
                        ? 'bg-red-700 text-red-100'
                        : status === 'warning'
                        ? 'bg-yellow-700 text-yellow-100'
                        : 'bg-green-700 text-green-100'
                    }`}
                  >
                    {status.toUpperCase()}
                  </Badge>
                </div>

                <div className="flex items-end gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs text-slate-400 mb-2">
                      <span>Current Value</span>
                      <span className={`font-mono font-bold ${getStatusColor(status)}`}>
                        {param.value.toFixed(2)} {param.unit}
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
                      <div
                        className={`h-full transition-all ${
                          status === 'critical'
                            ? 'bg-red-500'
                            : status === 'warning'
                            ? 'bg-yellow-500'
                            : 'bg-green-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Limit Indicators */}
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs font-mono">
                  <div className="p-2 rounded bg-slate-800 border border-slate-700">
                    <div className="text-slate-400">Min</div>
                    <div className="text-cyan-400 font-bold">{param.min}</div>
                  </div>
                  <div className="p-2 rounded bg-slate-800 border border-yellow-700">
                    <div className="text-yellow-400">Warning</div>
                    <div className="text-yellow-300 font-bold">{param.warning}</div>
                  </div>
                  <div className="p-2 rounded bg-slate-800 border border-red-700">
                    <div className="text-red-400">Critical</div>
                    <div className="text-red-300 font-bold">{param.critical}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Safety Recommendations */}
      <Card className="bg-slate-900 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg font-mono text-cyan-400">SAFETY RECOMMENDATIONS</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {criticalCount > 0 && (
            <Alert className="bg-red-950 border-red-700">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <AlertDescription className="text-red-300">
                <strong>CRITICAL:</strong> Immediate shutdown required. Check all critical parameters and resolve issues before restart.
              </AlertDescription>
            </Alert>
          )}

          {warningCount > 0 && (
            <Alert className="bg-yellow-950 border-yellow-700">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              <AlertDescription className="text-yellow-300">
                <strong>WARNING:</strong> Monitor parameters closely. Reduce thrust or increase cooling if needed.
              </AlertDescription>
            </Alert>
          )}

          {telemetry.batterySOC < 20 && (
            <Alert className="bg-yellow-950 border-yellow-700">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              <AlertDescription className="text-yellow-300">
                <strong>Low Battery:</strong> Battery charge below 20%. Plan for recharge soon.
              </AlertDescription>
            </Alert>
          )}

          {Math.max(...telemetry.inverterTemps) > 60 && (
            <Alert className="bg-yellow-950 border-yellow-700">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              <AlertDescription className="text-yellow-300">
                <strong>High Temperature:</strong> Inverter temperature approaching limits. Increase cooling or reduce thrust.
              </AlertDescription>
            </Alert>
          )}

          {telemetry.ozoneLevelPPM > 2 && (
            <Alert className="bg-yellow-950 border-yellow-700">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              <AlertDescription className="text-yellow-300">
                <strong>Ozone Detected:</strong> Ozone level elevated. Check filter status and increase ventilation.
              </AlertDescription>
            </Alert>
          )}

          {criticalCount === 0 && warningCount === 0 && (
            <Alert className="bg-green-950 border-green-700">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <AlertDescription className="text-green-300">
                <strong>All Systems Normal:</strong> System is operating within safe parameters. Continue normal operation.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
