import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Calculator, Zap, Battery, Thermometer } from 'lucide-react';

/**
 * Калькулятор энергопотребления ховерборда
 */
export function PowerConsumptionCalculator() {
  const [pwm, setPwm] = useState(80);
  const [modules, setModules] = useState(10);
  const [frequency, setFrequency] = useState(75);

  // Расчеты
  const powerPerModule = (pwm / 100) * 480; // Вт (48V × 10A при 100% PWM)
  const totalPower = powerPerModule * modules;
  const batteryCapacity = 2400; // Вт·ч (2 × 48V × 50Ah)
  const flightTime = (batteryCapacity / totalPower) * 60; // минуты
  const efficiency = 0.92; // КПД LLC-инвертора
  const actualPower = totalPower / efficiency;

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="text-cyan-400 flex items-center gap-2">
          <Calculator className="w-5 h-5" />
          Калькулятор энергопотребления
        </CardTitle>
        <CardDescription className="text-slate-400">
          Вычисление времени полета и потребления энергии
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* PWM Slider */}
        <div>
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            PWM (мощность): {pwm}%
          </label>
          <Slider
            value={[pwm]}
            onValueChange={(value) => setPwm(value[0])}
            min={0}
            max={100}
            step={5}
            className="w-full"
          />
          <p className="text-xs text-slate-400 mt-2">
            Мощность на модуль: {powerPerModule.toFixed(1)} Вт
          </p>
        </div>

        {/* Modules Slider */}
        <div>
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            Активные модули: {modules}
          </label>
          <Slider
            value={[modules]}
            onValueChange={(value) => setModules(value[0])}
            min={1}
            max={10}
            step={1}
            className="w-full"
          />
        </div>

        {/* Frequency Input */}
        <div>
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            Частота (кГц): {frequency}
          </label>
          <Input
            type="number"
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="bg-slate-800 border-slate-700 text-slate-100"
          />
        </div>

        {/* Results */}
        <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-700">
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Общее потребление</p>
            <p className="text-xl font-bold text-cyan-400">{totalPower.toFixed(0)} Вт</p>
          </div>
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Время полета</p>
            <p className="text-xl font-bold text-green-400">{flightTime.toFixed(1)} мин</p>
          </div>
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Реальное потребление (с потерями)</p>
            <p className="text-xl font-bold text-amber-400">{actualPower.toFixed(0)} Вт</p>
          </div>
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Емкость батареи</p>
            <p className="text-xl font-bold text-purple-400">{batteryCapacity} Вт·ч</p>
          </div>
        </div>

        <Alert className="bg-cyan-900/20 border-cyan-800">
          <AlertDescription className="text-cyan-300 text-sm">
            <strong>Рекомендация:</strong> Для 10-минутного полета используйте PWM 75-85% с 10 активными модулями.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

/**
 * Калькулятор температуры GaN-транзисторов
 */
export function TemperatureCalculator() {
  const [ambientTemp, setAmbientTemp] = useState(25);
  const [pwm, setPwm] = useState(80);
  const [coolingFan, setCoolingFan] = useState(true);

  // Расчеты
  const powerDissipation = (pwm / 100) * 48; // Вт (примерно)
  const thermalResistance = coolingFan ? 0.5 : 1.2; // °C/Вт
  const junctionTemp = ambientTemp + powerDissipation * thermalResistance;
  const maxTemp = 150; // °C
  const safetyMargin = maxTemp - junctionTemp;
  const isSafe = safetyMargin > 10;

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="text-amber-400 flex items-center gap-2">
          <Thermometer className="w-5 h-5" />
          Калькулятор температуры GaN-транзисторов
        </CardTitle>
        <CardDescription className="text-slate-400">
          Прогноз температуры кристалла при различных условиях
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Ambient Temperature */}
        <div>
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            Температура окружающей среды: {ambientTemp}°C
          </label>
          <Slider
            value={[ambientTemp]}
            onValueChange={(value) => setAmbientTemp(value[0])}
            min={0}
            max={50}
            step={1}
            className="w-full"
          />
        </div>

        {/* PWM */}
        <div>
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            PWM (мощность): {pwm}%
          </label>
          <Slider
            value={[pwm]}
            onValueChange={(value) => setPwm(value[0])}
            min={0}
            max={100}
            step={5}
            className="w-full"
          />
        </div>

        {/* Cooling Fan */}
        <div className="flex items-center gap-3 p-3 bg-slate-800 rounded">
          <input
            type="checkbox"
            checked={coolingFan}
            onChange={(e) => setCoolingFan(e.target.checked)}
            className="w-4 h-4"
          />
          <label className="text-sm text-slate-300">Система охлаждения включена</label>
        </div>

        {/* Results */}
        <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-700">
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Рассеиваемая мощность</p>
            <p className="text-xl font-bold text-amber-400">{powerDissipation.toFixed(1)} Вт</p>
          </div>
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Тепловое сопротивление</p>
            <p className="text-xl font-bold text-orange-400">{thermalResistance.toFixed(2)} °C/Вт</p>
          </div>
          <div className={`p-4 rounded ${isSafe ? 'bg-green-900/30' : 'bg-red-900/30'}`}>
            <p className="text-xs text-slate-400 mb-1">Температура кристалла</p>
            <p className={`text-xl font-bold ${isSafe ? 'text-green-400' : 'text-red-400'}`}>
              {junctionTemp.toFixed(1)}°C
            </p>
          </div>
          <div className={`p-4 rounded ${isSafe ? 'bg-green-900/30' : 'bg-red-900/30'}`}>
            <p className="text-xs text-slate-400 mb-1">Запас до максимума</p>
            <p className={`text-xl font-bold ${isSafe ? 'text-green-400' : 'text-red-400'}`}>
              {safetyMargin.toFixed(1)}°C
            </p>
          </div>
        </div>

        <Alert className={isSafe ? 'bg-green-900/20 border-green-800' : 'bg-red-900/20 border-red-800'}>
          <AlertDescription className={isSafe ? 'text-green-300 text-sm' : 'text-red-300 text-sm'}>
            {isSafe ? (
              <strong>✓ Температура в норме. Безопасно работать.</strong>
            ) : (
              <strong>⚠ Опасно! Температура слишком высокая. Включите охлаждение или снизьте PWM.</strong>
            )}
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

/**
 * Калькулятор батареи
 */
export function BatteryCalculator() {
  const [voltage, setVoltage] = useState(48);
  const [capacity, setCapacity] = useState(50);
  const [current, setCurrent] = useState(100);

  // Расчеты
  const energy = voltage * capacity; // Вт·ч
  const flightTime = (energy / current) * 60; // секунды
  const chargeTime = capacity / 10; // часов (при 10A зарядке)
  const cycles = 500; // типичное количество циклов для Li-Po
  const totalEnergy = energy * cycles;

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="text-green-400 flex items-center gap-2">
          <Battery className="w-5 h-5" />
          Калькулятор батареи
        </CardTitle>
        <CardDescription className="text-slate-400">
          Расчет параметров Li-Po батареи
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Voltage */}
        <div>
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            Напряжение: {voltage}В
          </label>
          <Slider
            value={[voltage]}
            onValueChange={(value) => setVoltage(value[0])}
            min={24}
            max={96}
            step={12}
            className="w-full"
          />
        </div>

        {/* Capacity */}
        <div>
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            Емкость: {capacity}Ач
          </label>
          <Slider
            value={[capacity]}
            onValueChange={(value) => setCapacity(value[0])}
            min={10}
            max={100}
            step={5}
            className="w-full"
          />
        </div>

        {/* Current */}
        <div>
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            Ток разряда: {current}А
          </label>
          <Slider
            value={[current]}
            onValueChange={(value) => setCurrent(value[0])}
            min={10}
            max={200}
            step={10}
            className="w-full"
          />
        </div>

        {/* Results */}
        <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-700">
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Энергия</p>
            <p className="text-xl font-bold text-green-400">{energy} Вт·ч</p>
          </div>
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Время полета</p>
            <p className="text-xl font-bold text-cyan-400">{(flightTime / 60).toFixed(1)} мин</p>
          </div>
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Время зарядки</p>
            <p className="text-xl font-bold text-amber-400">{chargeTime.toFixed(1)} ч</p>
          </div>
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Всего энергии за 500 циклов</p>
            <p className="text-xl font-bold text-purple-400">{totalEnergy} кВт·ч</p>
          </div>
        </div>

        <Alert className="bg-green-900/20 border-green-800">
          <AlertDescription className="text-green-300 text-sm">
            <strong>Информация:</strong> Li-Po батареи требуют специального зарядного устройства и хранения в прохладном месте.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

/**
 * Симулятор тяги
 */
export function ThrustSimulator() {
  const [electrodes, setElectrodes] = useState(750);
  const [voltage, setVoltage] = useState(4800);
  const [thrustPerElectrode, setThrustPerElectrode] = useState(0.15);

  // Расчеты
  const totalThrust = electrodes * thrustPerElectrode;
  const platformMass = 20; // кг
  const gravity = 9.81; // м/с²
  const weightForce = platformMass * gravity; // Н
  const liftCapacity = totalThrust / weightForce; // раз от собственного веса
  const accelerationUp = (totalThrust - weightForce) / platformMass; // м/с²

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="text-cyan-400 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Симулятор тяги
        </CardTitle>
        <CardDescription className="text-slate-400">
          Расчет подъемной силы и ускорения
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Electrodes */}
        <div>
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            Количество электродов: {electrodes}
          </label>
          <Slider
            value={[electrodes]}
            onValueChange={(value) => setElectrodes(value[0])}
            min={100}
            max={1000}
            step={50}
            className="w-full"
          />
        </div>

        {/* Voltage */}
        <div>
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            Напряжение: {voltage}В
          </label>
          <Slider
            value={[voltage]}
            onValueChange={(value) => setVoltage(value[0])}
            min={2000}
            max={5000}
            step={100}
            className="w-full"
          />
        </div>

        {/* Thrust per Electrode */}
        <div>
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            Тяга на электрод: {thrustPerElectrode.toFixed(3)} Н
          </label>
          <Slider
            value={[thrustPerElectrode * 1000]}
            onValueChange={(value) => setThrustPerElectrode(value[0] / 1000)}
            min={50}
            max={300}
            step={10}
            className="w-full"
          />
        </div>

        {/* Results */}
        <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-700">
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Общая тяга</p>
            <p className="text-xl font-bold text-cyan-400">{totalThrust.toFixed(1)} Н</p>
          </div>
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Вес платформы</p>
            <p className="text-xl font-bold text-amber-400">{weightForce.toFixed(1)} Н</p>
          </div>
          <div className={`p-4 rounded ${liftCapacity >= 1 ? 'bg-green-900/30' : 'bg-red-900/30'}`}>
            <p className="text-xs text-slate-400 mb-1">Грузоподъемность</p>
            <p className={`text-xl font-bold ${liftCapacity >= 1 ? 'text-green-400' : 'text-red-400'}`}>
              {liftCapacity.toFixed(2)}x
            </p>
          </div>
          <div className="bg-slate-800 p-4 rounded">
            <p className="text-xs text-slate-400 mb-1">Ускорение вверх</p>
            <p className="text-xl font-bold text-green-400">{accelerationUp.toFixed(2)} м/с²</p>
          </div>
        </div>

        <Alert className={liftCapacity >= 1 ? 'bg-green-900/20 border-green-800' : 'bg-red-900/20 border-red-800'}>
          <AlertDescription className={liftCapacity >= 1 ? 'text-green-300 text-sm' : 'text-red-300 text-sm'}>
            {liftCapacity >= 1 ? (
              <strong>✓ Тяга достаточна для подъема платформы!</strong>
            ) : (
              <strong>⚠ Тяга недостаточна. Увеличьте напряжение или количество электродов.</strong>
            )}
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
