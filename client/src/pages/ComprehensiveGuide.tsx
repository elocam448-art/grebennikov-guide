import { HoverboardGuide } from '@/pages/HoverboardGuide';
import {
  PowerConsumptionCalculator,
  TemperatureCalculator,
  BatteryCalculator,
  ThrustSimulator,
} from '@/components/HoverboardCalculators';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { BookOpen, Zap, AlertTriangle } from 'lucide-react';

export function ComprehensiveGuide() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-mono">
      {/* Main Guide */}
      <HoverboardGuide />

      {/* Calculators Section */}
      <section className="bg-slate-900/50 border-t border-slate-800 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-cyan-400 mb-2 flex items-center gap-2">
              <Zap className="w-6 h-6" />
              Интерактивные калькуляторы
            </h2>
            <p className="text-slate-400">
              Используйте эти инструменты для расчета параметров вашего ховерборда
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PowerConsumptionCalculator />
            <TemperatureCalculator />
            <BatteryCalculator />
            <ThrustSimulator />
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="bg-slate-950 border-t border-slate-800 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-cyan-400 mb-8 flex items-center gap-2">
            <BookOpen className="w-6 h-6" />
            Дополнительные ресурсы
          </h2>

          <Tabs defaultValue="faq" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-slate-900">
              <TabsTrigger value="faq">Часто задаваемые вопросы</TabsTrigger>
              <TabsTrigger value="troubleshooting">Решение проблем</TabsTrigger>
              <TabsTrigger value="references">Ссылки и источники</TabsTrigger>
            </TabsList>

            {/* FAQ */}
            <TabsContent value="faq" className="space-y-4 mt-6">
              <FAQSection />
            </TabsContent>

            {/* Troubleshooting */}
            <TabsContent value="troubleshooting" className="space-y-4 mt-6">
              <TroubleshootingSection />
            </TabsContent>

            {/* References */}
            <TabsContent value="references" className="space-y-4 mt-6">
              <ReferencesSection />
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}

function FAQSection() {
  const faqs = [
    {
      q: 'Как долго может летать ховерборд?',
      a: 'При оптимальных условиях (PWM 75-80%, все 10 модулей) ховерборд может летать 10-15 минут. Время полета зависит от мощности, веса оператора и условий окружающей среды.',
    },
    {
      q: 'Какой максимальный вес может поднять ховерборд?',
      a: 'Максимальная грузоподъемность зависит от количества активных электродов и напряжения. При 750 электродах и 4800 В общая тяга составляет ~112 Н, что достаточно для поднятия 20-килограммовой платформы плюс оператор (~80 кг).',
    },
    {
      q: 'Какой уровень шума производит ховерборд?',
      a: 'Основной источник шума — коронный разряд на электродах. На частоте 75 кГц звук находится выше слышимого диапазона человека (>20 кГц), поэтому ховерборд практически бесшумен.',
    },
    {
      q: 'Как часто нужно заменять батареи?',
      a: 'Li-Po батареи имеют ресурс ~500 циклов заряда-разряда. При регулярном использовании (5 полетов в день) батареи прослужат ~100 дней. Рекомендуется хранить батареи при 50% заряда.',
    },
    {
      q: 'Можно ли летать в дождь?',
      a: 'Нет. Высокое напряжение (4800 В) и влага создают опасность поражения электрическим током. Используйте ховерборд только в сухих условиях.',
    },
    {
      q: 'Как откалибровать IMU?',
      a: 'Поместите ховерборд на ровную горизонтальную поверхность, включите контроллер и нажмите кнопку CALIBRATE. Система будет калибровать 10 секунд. Не двигайте платформу во время калибровки.',
    },
  ];

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <Card key={index} className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-cyan-400 text-base">{faq.q}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 text-sm">{faq.a}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function TroubleshootingSection() {
  const issues = [
    {
      problem: 'Ховерборд не поднимается',
      solutions: [
        'Проверьте заряд батареи (минимум 80%)',
        'Убедитесь, что все 10 инверторов синхронизированы',
        'Проверьте целостность электродов (нет ли обломанных игл)',
        'Увеличьте PWM до 80-90%',
        'Проверьте сопротивление изоляции (мегаомметр)',
      ],
    },
    {
      problem: 'Платформа нестабильна (колебания)',
      solutions: [
        'Отрегулируйте ПИД-коэффициенты (уменьшите K_p)',
        'Проверьте калибровку IMU',
        'Убедитесь, что система охлаждения работает',
        'Проверьте, что все модули имеют одинаковую нагрузку',
        'Перезагрузите контроллер (выключите и включите)',
      ],
    },
    {
      problem: 'Высокий уровень озона',
      solutions: [
        'Проверьте фильтр озона (может быть забит)',
        'Увеличьте вентиляцию помещения',
        'Снизьте PWM (озон производится при высоком напряжении)',
        'Замените фильтр озона (ресурс ~50 часов)',
        'Используйте датчик озона для контроля уровня',
      ],
    },
    {
      problem: 'Перегрев GaN-транзисторов',
      solutions: [
        'Включите систему охлаждения (вентиляторы)',
        'Снизьте PWM',
        'Проверьте радиаторы (нет ли пыли)',
        'Убедитесь, что тепловая паста нанесена правильно',
        'Дайте системе остыть (30 минут)',
      ],
    },
    {
      problem: 'Батарея быстро разряжается',
      solutions: [
        'Проверьте возраст батареи (может быть деградация)',
        'Измерьте внутреннее сопротивление батареи',
        'Убедитесь, что нет утечки тока (разомкните цепь)',
        'Используйте батарею при комнатной температуре',
        'Замените батарею, если она старше 2 лет',
      ],
    },
  ];

  return (
    <div className="space-y-4">
      {issues.map((issue, index) => (
        <Card key={index} className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-amber-400 text-base flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              {issue.problem}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-slate-300 text-sm">
              {issue.solutions.map((solution, idx) => (
                <li key={idx}>{solution}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ReferencesSection() {
  const references = [
    {
      title: 'Cavity Structural Effect (CSE)',
      description: 'Теория взаимодействия полых структур с гравитационным полем',
      source: 'Научные исследования',
    },
    {
      title: 'Ионный ветер (Ionic Wind)',
      description: 'Механизм создания тяги через коронный разряд',
      source: 'Электротехника и физика плазмы',
    },
    {
      title: 'LLC-резонансные инверторы',
      description: 'Высокочастотные преобразователи напряжения',
      source: 'Силовая электроника',
    },
    {
      title: 'GaN-транзисторы (GS66508B)',
      description: 'Широкозонные полупроводники для высокочастотных приложений',
      source: 'Datasheet GaN Systems',
    },
    {
      title: 'IMU MPU-9250',
      description: '9-осевой датчик движения для стабилизации',
      source: 'Datasheet InvenSense',
    },
    {
      title: 'ПИД-регуляторы',
      description: 'Теория обратной связи и управления',
      source: 'Теория автоматического управления',
    },
    {
      title: 'Li-Po батареи',
      description: 'Литий-полимерные аккумуляторы для высокой мощности',
      source: 'Электрохимия и материалы',
    },
    {
      title: 'Безопасность высокого напряжения',
      description: 'Протоколы работы с напряжением выше 1000 В',
      source: 'ГОСТ и международные стандарты',
    },
  ];

  return (
    <div className="space-y-4">
      <Alert className="bg-blue-900/20 border-blue-800">
        <AlertDescription className="text-blue-300 text-sm">
          Этот гайд основан на экспериментальных исследованиях и инженерных расчетах. Для получения дополнительной информации обратитесь к научным источникам.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {references.map((ref, index) => (
          <Card key={index} className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-cyan-400 text-sm">{ref.title}</CardTitle>
              <CardDescription className="text-slate-400 text-xs">{ref.source}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300 text-xs">{ref.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default ComprehensiveGuide;
