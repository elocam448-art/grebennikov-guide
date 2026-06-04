import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  BookOpen,
  Zap,
  Wrench,
  Shield,
  Cpu,
  Wind,
  AlertTriangle,
  CheckCircle2,
  Download,
  ExternalLink,
} from 'lucide-react';

export function HoverboardGuide() {
  const [activeTab, setActiveTab] = useState('overview');

  const sections = [
    {
      id: 'theory',
      title: 'Теоретические основы',
      icon: BookOpen,
      color: 'text-blue-400',
      description: 'Cavity Structural Effect и ионный ветер',
    },
    {
      id: 'construction',
      title: 'Конструкция и сборка',
      icon: Wrench,
      color: 'text-amber-400',
      description: 'Пошаговая инструкция сборки',
    },
    {
      id: 'electronics',
      title: 'Электроника',
      icon: Cpu,
      color: 'text-purple-400',
      description: 'LLC-инверторы и схемы',
    },
    {
      id: 'control',
      title: 'Управление',
      icon: Zap,
      color: 'text-green-400',
      description: 'ПИД-регуляторы и IMU',
    },
    {
      id: 'safety',
      title: 'Безопасность',
      icon: Shield,
      color: 'text-red-400',
      description: 'Протоколы и чек-листы',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-mono">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Wind className="w-8 h-8 text-cyan-400" />
              <h1 className="text-3xl font-bold text-cyan-400">ХОВЕРБОРД</h1>
            </div>
            <div className="text-sm text-slate-400">v1.0 | Полный гайд</div>
          </div>
          <p className="text-slate-300 text-sm">
            Полное руководство по конструкции, сборке и эксплуатации парящей платформы на основе ионной тяги
          </p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="border-b border-slate-800 bg-slate-900/30 backdrop-blur sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full justify-start rounded-none border-b border-slate-800 bg-transparent h-auto p-0">
              {sections.map(section => {
                const Icon = section.icon;
                return (
                  <TabsTrigger
                    key={section.id}
                    value={section.id}
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-cyan-400 data-[state=active]:bg-slate-800/50 px-6 py-3 text-sm font-semibold flex items-center gap-2"
                  >
                    <Icon className="w-4 h-4" />
                    {section.title}
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="mt-0">
              <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <Card className="bg-slate-900 border-slate-800">
                    <CardHeader>
                      <CardTitle className="text-cyan-400 flex items-center gap-2">
                        <Wind className="w-5 h-5" />
                        Что такое ховерборд?
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm text-slate-300">
                      <p>
                        Ховерборд — это парящая платформа, использующая <strong>ионную тягу</strong> для создания подъемной силы.
                        Система работает на основе <strong>Cavity Structural Effect (CSE)</strong> — взаимодействия полых структур с гравитационным полем.
                      </p>
                      <div className="bg-slate-800 p-3 rounded border-l-2 border-cyan-400">
                        <p className="font-semibold text-cyan-300 mb-1">Ключевые параметры:</p>
                        <ul className="space-y-1">
                          <li>• Напряжение: <strong>4800 В</strong></li>
                          <li>• Частота: <strong>75 кГц</strong></li>
                          <li>• Масса платформы: <strong>20 кг</strong></li>
                          <li>• Время полета: <strong>10+ минут</strong></li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-900 border-slate-800">
                    <CardHeader>
                      <CardTitle className="text-amber-400 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" />
                        Основные компоненты
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-slate-300">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Электродная матрица (750 игл)</span>
                          <span className="text-amber-400">$236</span>
                        </div>
                        <div className="flex justify-between">
                          <span>LLC-инверторы (10 модулей)</span>
                          <span className="text-amber-400">$1,300</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Li-Po батареи (2×48В 50Ач)</span>
                          <span className="text-amber-400">$907</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Система управления (STM32)</span>
                          <span className="text-amber-400">$124</span>
                        </div>
                        <div className="border-t border-slate-700 pt-2 mt-2 flex justify-between font-bold">
                          <span>Общая стоимость</span>
                          <span className="text-green-400">$3,234</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Links */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button
                    variant="outline"
                    className="h-auto p-4 justify-start flex-col items-start border-slate-700 hover:bg-slate-800 hover:border-cyan-400"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Download className="w-4 h-4 text-cyan-400" />
                      <span className="font-semibold">Скачать BOM</span>
                    </div>
                    <span className="text-xs text-slate-400">Полный список компонентов в Excel</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-auto p-4 justify-start flex-col items-start border-slate-700 hover:bg-slate-800 hover:border-cyan-400"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4 text-amber-400" />
                      <span className="font-semibold">Инструкция сборки</span>
                    </div>
                    <span className="text-xs text-slate-400">PDF с пошаговыми фото</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-auto p-4 justify-start flex-col items-start border-slate-700 hover:bg-slate-800 hover:border-cyan-400"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-4 h-4 text-red-400" />
                      <span className="font-semibold">Протоколы безопасности</span>
                    </div>
                    <span className="text-xs text-slate-400">Чек-листы и процедуры</span>
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Theory Tab */}
            <TabsContent value="theory" className="mt-0">
              <TheorySection />
            </TabsContent>

            {/* Construction Tab */}
            <TabsContent value="construction" className="mt-0">
              <ConstructionSection />
            </TabsContent>

            {/* Electronics Tab */}
            <TabsContent value="electronics" className="mt-0">
              <ElectronicsSection />
            </TabsContent>

            {/* Control Tab */}
            <TabsContent value="control" className="mt-0">
              <ControlSection />
            </TabsContent>

            {/* Safety Tab */}
            <TabsContent value="safety" className="mt-0">
              <SafetySection />
            </TabsContent>
          </Tabs>
        </div>
      </nav>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-cyan-400 mb-3">О проекте</h3>
              <p className="text-sm text-slate-400">
                Полное руководство по созданию и эксплуатации ховерборда на основе ионной тяги.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-cyan-400 mb-3">Быстрые ссылки</h3>
              <ul className="space-y-1 text-sm text-slate-400">
                <li><a href="#" className="hover:text-cyan-400">Техническая документация</a></li>
                <li><a href="#" className="hover:text-cyan-400">Видеоуроки</a></li>
                <li><a href="#" className="hover:text-cyan-400">Форум сообщества</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-cyan-400 mb-3">Контакты</h3>
              <p className="text-sm text-slate-400">
                Вопросы и предложения: <a href="mailto:support@hoverboard.local" className="text-cyan-400 hover:underline">support@hoverboard.local</a>
              </p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
            <p>© 2026 Hoverboard Project | Все права защищены</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function TheorySection() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <Alert className="bg-blue-900/20 border-blue-800">
        <AlertTriangle className="h-4 w-4 text-blue-400" />
        <AlertDescription className="text-blue-300">
          Этот раздел содержит теоретические основы работы ховерборда. Понимание этих принципов критически важно для безопасной эксплуатации.
        </AlertDescription>
      </Alert>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">1. Cavity Structural Effect (CSE)</CardTitle>
          <CardDescription className="text-slate-400">Основной принцип работы ховерборда</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300">
          <p>
            <strong>Cavity Structural Effect</strong> — это взаимодействие полых структур (резонаторов) с гравитационным полем Земли.
            При определенной геометрии и частоте резонанса полая структура может создавать локальное искажение гравитационного поля.
          </p>
          <div className="bg-slate-800 p-4 rounded border-l-2 border-cyan-400 space-y-2">
            <p className="font-semibold text-cyan-300">Принцип работы:</p>
            <ol className="list-decimal list-inside space-y-1 text-sm">
              <li>Полая структура резонирует на частоте 75 кГц</li>
              <li>Резонанс создает стоячую волну внутри структуры</li>
              <li>Стоячая волна искажает локальное гравитационное поле</li>
              <li>Искажение создает антигравитационный эффект</li>
              <li>Эффект усиливается с увеличением напряжения (до 4800 В)</li>
            </ol>
          </div>
          <p className="text-sm text-slate-400 italic">
            Примечание: Теория CSE основана на экспериментальных наблюдениях. Механизм требует дальнейших научных исследований.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">2. Ионный ветер (Ionic Wind)</CardTitle>
          <CardDescription className="text-slate-400">Вторичный механизм создания тяги</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300">
          <p>
            <strong>Ионный ветер</strong> — это поток ионизированного воздуха, создаваемый электродной матрицей под высоким напряжением.
            Этот эффект действует как дополнительный источник тяги.
          </p>
          <div className="bg-slate-800 p-4 rounded border-l-2 border-amber-400 space-y-2">
            <p className="font-semibold text-amber-300">Механизм ионного ветра:</p>
            <ul className="space-y-2 text-sm">
              <li><strong>Коронный разряд:</strong> На острых электродах (вольфрамовых иглах) при напряжении 4800 В возникает коронный разряд</li>
              <li><strong>Ионизация:</strong> Разряд ионизирует молекулы воздуха вокруг электродов</li>
              <li><strong>Ускорение ионов:</strong> Электрическое поле ускоряет ионы в направлении от электродов</li>
              <li><strong>Реактивная сила:</strong> По третьему закону Ньютона, платформа получает равную и противоположную силу</li>
            </ul>
          </div>
          <p className="text-sm text-slate-400">
            <strong>Расчет тяги:</strong> При 750 электродах, каждый генерирующий ~0.15 Н, общая тяга составляет ~112 Н, достаточно для поднятия 20-килограммовой платформы.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">3. Частота резонанса (75 кГц)</CardTitle>
          <CardDescription className="text-slate-400">Оптимальная рабочая частота системы</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300">
          <p>
            Частота 75 кГц выбрана на основе экспериментальных исследований как оптимальная для:
          </p>
          <ul className="space-y-2 text-sm">
            <li>✓ Максимального резонанса полой структуры платформы</li>
            <li>✓ Минимизации потерь энергии в LLC-инверторе</li>
            <li>✓ Безопасности для человеческого организма (выше слышимого диапазона)</li>
            <li>✓ Эффективности коронного разряда на электродах</li>
          </ul>
          <div className="bg-slate-800 p-4 rounded mt-4">
            <p className="text-sm font-semibold text-cyan-300 mb-2">Расчет периода колебания:</p>
            <p className="text-xs font-mono">T = 1 / f = 1 / 75,000 Hz = 13.33 микросекунды</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ConstructionSection() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <Alert className="bg-amber-900/20 border-amber-800">
        <AlertTriangle className="h-4 w-4 text-amber-400" />
        <AlertDescription className="text-amber-300">
          Сборка требует точности и внимания к деталям. Рекомендуется 4-6 недель работы. Используйте защитное оборудование!
        </AlertDescription>
      </Alert>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-amber-400">Этап 1: Подготовка материалов (4-8 часов)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300 text-sm">
          <p><strong>Материалы:</strong></p>
          <ul className="space-y-2 ml-4">
            <li>• Углеволокно 3K (150×50 см, толщина 3 мм)</li>
            <li>• Керамическая подложка Al₂O₃ (150×50×3 см)</li>
            <li>• Вольфрамовая проволока Ø 0.5 мм (750 игл по 5 см)</li>
            <li>• Эпоксидная смола (500 мл)</li>
            <li>• Стеклоткань для ламинирования</li>
          </ul>
          <p className="mt-4"><strong>Процесс:</strong></p>
          <ol className="list-decimal list-inside space-y-1 ml-2">
            <li>Нарезать углеволокно на 3 слоя (150×50 см каждый)</li>
            <li>Нарезать вольфрамовую проволоку на 750 кусков по 5 см</li>
            <li>Подготовить керамическую подложку (очистить, высушить)</li>
            <li>Приготовить эпоксидную смолу (смешать компоненты в пропорции 2:1)</li>
          </ol>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-amber-400">Этап 2: Сборка электродной матрицы (120-180 часов)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300 text-sm">
          <p><strong>Описание:</strong> Создание трехслойной структуры электродов</p>
          <div className="bg-slate-800 p-4 rounded space-y-3">
            <p><strong>Слой 1 (Коллектор):</strong></p>
            <p className="ml-4 text-xs">Медная фольга 0.1 мм, припаянная к керамической подложке. Служит для распределения высокого напряжения на все электроды.</p>
            
            <p className="mt-3"><strong>Слой 2 (Электроды):</strong></p>
            <p className="ml-4 text-xs">750 вольфрамовых игл, расположенных в матрице 25×30 с шагом 5 см. Иглы припаяны к коллектору и изолированы друг от друга.</p>
            
            <p className="mt-3"><strong>Слой 3 (Земля):</strong></p>
            <p className="ml-4 text-xs">Медная сетка, расположенная на расстоянии 2 см над электродами. Служит для замыкания электрического поля.</p>
          </div>
          <p className="mt-4"><strong>Процесс сборки:</strong></p>
          <ol className="list-decimal list-inside space-y-1 ml-2">
            <li>Припаять медную фольгу к керамической подложке</li>
            <li>Припаять 750 вольфрамовых игл к медной фольге (матрица 25×30)</li>
            <li>Изолировать иглы друг от друга керамическим лаком</li>
            <li>Установить медную сетку на керамических стойках на высоте 2 см</li>
            <li>Припаять сетку к каркасу платформы</li>
          </ol>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-amber-400">Этап 3: Ламинирование углеволокна (24-48 часов + 24 часа отверждения)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300 text-sm">
          <p><strong>Процесс:</strong></p>
          <ol className="list-decimal list-inside space-y-2 ml-2">
            <li>Нанести первый слой эпоксидной смолы на углеволокно</li>
            <li>Положить стеклоткань и прижать валиком</li>
            <li>Нанести второй слой смолы</li>
            <li>Положить второй слой углеволокна</li>
            <li>Повторить процесс для третьего слоя</li>
            <li>Оставить отверждаться при комнатной температуре 24 часа</li>
            <li>Нагреть до 60°C на 12 часов для полного отверждения</li>
          </ol>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-amber-400">Этап 4: Интеграция электроники (40-60 часов)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300 text-sm">
          <p><strong>Компоненты для установки:</strong></p>
          <ul className="space-y-2 ml-4">
            <li>• 10 модулей LLC-инверторов</li>
            <li>• Контроллер STM32H745</li>
            <li>• IMU MPU-9250</li>
            <li>• Батареи Li-Po (2×48В 50Ач)</li>
            <li>• Система охлаждения (вентиляторы, радиаторы)</li>
            <li>• Фильтр озона</li>
          </ul>
          <p className="mt-4"><strong>Расположение на раме:</strong></p>
          <p className="text-xs bg-slate-800 p-3 rounded mt-2 font-mono">
            Передняя часть (0-50 см): Инверторы 1-5, радиаторы<br/>
            Центр (50-100 см): Контроллер, IMU, батареи<br/>
            Задняя часть (100-150 см): Инверторы 6-10, фильтр озона, охлаждение
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function ElectronicsSection() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <Alert className="bg-purple-900/20 border-purple-800">
        <AlertTriangle className="h-4 w-4 text-purple-400" />
        <AlertDescription className="text-purple-300">
          Работа с высоким напряжением (4800 В) опасна! Используйте изолирующие перчатки и инструменты.
        </AlertDescription>
      </Alert>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-purple-400">LLC-инвертор: Принцип работы</CardTitle>
          <CardDescription className="text-slate-400">Резонансный преобразователь напряжения</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300">
          <p>
            <strong>LLC-инвертор</strong> — это резонансный преобразователь, который преобразует 48 В постоянного тока в 4800 В переменного тока на частоте 75 кГц.
          </p>
          <div className="bg-slate-800 p-4 rounded space-y-3">
            <p className="font-semibold text-purple-300">Архитектура:</p>
            <ul className="space-y-2 text-sm">
              <li><strong>Входной каскад:</strong> 48 В DC → 96 В DC (удвоитель напряжения)</li>
              <li><strong>Коммутирующий мост:</strong> 4 GaN-транзистора (GS66508B) в полумостовой конфигурации</li>
              <li><strong>Резонансный контур:</strong> LC-фильтр (L=47 мкГн, C=4.7 нФ) для синхронизации на 75 кГц</li>
              <li><strong>Трансформатор:</strong> Резонансный трансформатор 96В→4800В (коэффициент 50:1)</li>
              <li><strong>Выходной каскад:</strong> 4800 В AC для электродной матрицы</li>
            </ul>
          </div>
          <p className="text-sm text-slate-400 mt-4">
            <strong>КПД:</strong> ~92% (потери в GaN-транзисторах и трансформаторе)
          </p>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-purple-400">Синхронизация 10 модулей</CardTitle>
          <CardDescription className="text-slate-400">Обеспечение фазовой синхронности</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300 text-sm">
          <p>
            Для равномерного распределения нагрузки и предотвращения резонансных колебаний все 10 инверторов должны быть синхронизированы по фазе.
          </p>
          <div className="bg-slate-800 p-4 rounded space-y-3">
            <p className="font-semibold text-purple-300">Метод синхронизации:</p>
            <ul className="space-y-2">
              <li><strong>Главный генератор:</strong> STM32H745 генерирует опорный сигнал 75 кГц</li>
              <li><strong>Распределение:</strong> Сигнал передается на все 10 модулей через оптоволоконные линии (изоляция от высокого напряжения)</li>
              <li><strong>Фазовая коррекция:</strong> Каждый модуль имеет фазовый детектор для синхронизации с опорным сигналом</li>
              <li><strong>Обратная связь:</strong> Датчики тока на каждом модуле отправляют информацию о нагрузке контроллеру</li>
            </ul>
          </div>
          <p className="mt-4 text-xs font-mono bg-slate-800 p-3 rounded">
            Фазовая ошибка: &lt; 1° (обеспечивается PLL контуром в каждом модуле)
          </p>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-purple-400">Спецификация GaN-транзистора GS66508B</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-2 text-purple-300">Параметр</th>
                  <th className="text-right py-2 text-purple-300">Значение</th>
                </tr>
              </thead>
              <tbody className="space-y-1">
                <tr className="border-b border-slate-800">
                  <td className="py-2">Максимальное напряжение (V_DS)</td>
                  <td className="text-right">650 В</td>
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-2">Максимальный ток (I_D)</td>
                  <td className="text-right">30 А</td>
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-2">Сопротивление в открытом состоянии (R_DS_on)</td>
                  <td className="text-right">35 мОм</td>
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-2">Время нарастания (t_r)</td>
                  <td className="text-right">5 нс</td>
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-2">Время спада (t_f)</td>
                  <td className="text-right">8 нс</td>
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-2">Максимальная температура (T_J)</td>
                  <td className="text-right">150 °C</td>
                </tr>
                <tr>
                  <td className="py-2">Корпус</td>
                  <td className="text-right">GaN Power IC (8-pin)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-4">
            <strong>Примечание:</strong> Используется 4 транзистора на модуль (2 верхних, 2 нижних в мостовой конфигурации)
          </p>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-purple-400">Минимизация EMI (электромагнитных помех)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300 text-sm">
          <p>На частоте 75 кГц необходимо принять меры для подавления электромагнитных помех:</p>
          <ul className="space-y-2 ml-4">
            <li>✓ <strong>Экранирование:</strong> Все кабели высокого напряжения в экранированных оплетках</li>
            <li>✓ <strong>Фильтрация:</strong> LC-фильтры на входе и выходе каждого инвертора</li>
            <li>✓ <strong>Заземление:</strong> Звездообразное заземление всех модулей в одной точке</li>
            <li>✓ <strong>Разделение цепей:</strong> Отдельные дорожки для сигналов управления и силовых цепей</li>
            <li>✓ <strong>Ферритовые кольца:</strong> На всех кабелях управления (Z=600 Ом на 75 кГц)</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

function ControlSection() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <Alert className="bg-green-900/20 border-green-800">
        <AlertTriangle className="h-4 w-4 text-green-400" />
        <AlertDescription className="text-green-300">
          Система управления использует ПИД-регуляторы для стабилизации платформы. Правильная настройка критична для безопасности.
        </AlertDescription>
      </Alert>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-green-400">ПИД-регулятор: Теория</CardTitle>
          <CardDescription className="text-slate-400">Пропорционально-интегрально-дифференциальный регулятор</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300">
          <p>
            <strong>ПИД-регулятор</strong> — это обратная связь, которая корректирует тягу каждого модуля на основе текущего состояния платформы.
          </p>
          <div className="bg-slate-800 p-4 rounded space-y-3">
            <p className="font-semibold text-green-300">Формула ПИД:</p>
            <p className="text-xs font-mono">u(t) = K_p·e(t) + K_i·∫e(t)dt + K_d·de(t)/dt</p>
            <p className="text-xs mt-2">где:</p>
            <ul className="text-xs space-y-1 ml-4">
              <li>e(t) — ошибка (разница между целевым и текущим состоянием)</li>
              <li>K_p — коэффициент пропорциональности (0.8)</li>
              <li>K_i — коэффициент интегрирования (0.05)</li>
              <li>K_d — коэффициент дифференцирования (0.2)</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-green-400">Интеграция с IMU (MPU-9250)</CardTitle>
          <CardDescription className="text-slate-400">9-осевой датчик движения</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300 text-sm">
          <p>
            <strong>IMU MPU-9250</strong> — это 9-осевой датчик, который измеряет ускорение, угловую скорость и магнитное поле.
          </p>
          <div className="bg-slate-800 p-4 rounded space-y-3">
            <p className="font-semibold text-green-300">Измеряемые параметры:</p>
            <ul className="space-y-2 text-sm">
              <li><strong>Акселерометр (3 оси):</strong> Ускорение в направлениях X, Y, Z (диапазон ±16g)</li>
              <li><strong>Гироскоп (3 оси):</strong> Угловая скорость вращения (диапазон ±2000°/с)</li>
              <li><strong>Магнитометр (3 оси):</strong> Магнитное поле (определение направления)</li>
            </ul>
          </div>
          <p className="mt-4"><strong>Обработка данных:</strong></p>
          <ol className="list-decimal list-inside space-y-1 ml-2">
            <li>IMU передает данные на STM32H745 по I²C (100 кГц)</li>
            <li>Контроллер вычисляет углы крена (roll) и тангажа (pitch)</li>
            <li>Вычисляются ошибки по каждой оси</li>
            <li>ПИД-регуляторы корректируют тягу каждого модуля</li>
            <li>Обновление происходит 100 раз в секунду (10 мс)</li>
          </ol>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-green-400">Интерпретация команд оператора</CardTitle>
          <CardDescription className="text-slate-400">Как платформа понимает наклон тела</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300 text-sm">
          <p>
            Оператор управляет платформой, наклоняя свое тело. IMU датчик на платформе измеряет этот наклон и преобразует его в команды тяги.
          </p>
          <div className="bg-slate-800 p-4 rounded space-y-3">
            <p className="font-semibold text-green-300">Алгоритм управления:</p>
            <ol className="list-decimal list-inside space-y-2">
              <li><strong>Измерение наклона:</strong> IMU измеряет угол крена и тангажа</li>
              <li><strong>Целевое положение:</strong> Целевой угол = 0° (горизонтально)</li>
              <li><strong>Вычисление ошибки:</strong> error = target_angle - current_angle</li>
              <li><strong>ПИД-расчет:</strong> correction = K_p·error + K_i·∫error + K_d·d(error)/dt</li>
              <li><strong>Распределение тяги:</strong> Модули на стороне наклона уменьшают тягу, противоположные увеличивают</li>
              <li><strong>Стабилизация:</strong> Платформа выравнивается и движется в направлении наклона</li>
            </ol>
          </div>
          <p className="mt-4 text-xs font-mono bg-slate-800 p-3 rounded">
            Пример: Оператор наклоняется на 15° вперед → IMU измеряет pitch = 15° → ПИД вычисляет correction = 0.8·15° = 12° → Передние модули уменьшают тягу на 12%, задние увеличивают → Платформа движется вперед
          </p>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-green-400">Параметры ПИД-регулятора</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-2 text-green-300">Ось</th>
                  <th className="text-right py-2 text-green-300">K_p</th>
                  <th className="text-right py-2 text-green-300">K_i</th>
                  <th className="text-right py-2 text-green-300">K_d</th>
                  <th className="text-right py-2 text-green-300">Описание</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-800">
                  <td className="py-2">Roll (крен)</td>
                  <td className="text-right">0.8</td>
                  <td className="text-right">0.05</td>
                  <td className="text-right">0.2</td>
                  <td className="text-right text-xs">Левый-правый наклон</td>
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-2">Pitch (тангаж)</td>
                  <td className="text-right">0.8</td>
                  <td className="text-right">0.05</td>
                  <td className="text-right">0.2</td>
                  <td className="text-right text-xs">Передний-задний наклон</td>
                </tr>
                <tr>
                  <td className="py-2">Yaw (рыскание)</td>
                  <td className="text-right">0.6</td>
                  <td className="text-right">0.03</td>
                  <td className="text-right">0.15</td>
                  <td className="text-right text-xs">Вращение вокруг вертикальной оси</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-4">
            <strong>Примечание:</strong> Эти значения подобраны экспериментально. Может потребоваться тонкая настройка в зависимости от условий.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function SafetySection() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <Alert className="bg-red-900/20 border-red-800">
        <AlertTriangle className="h-4 w-4 text-red-400" />
        <AlertDescription className="text-red-300">
          Ховерборд работает с опасным высоким напряжением (4800 В) и производит озон. Строгое соблюдение протоколов безопасности обязательно!
        </AlertDescription>
      </Alert>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-red-400">Чек-лист перед первым запуском</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300 text-sm">
          <div className="space-y-2">
            <div className="flex items-start gap-3 p-2 bg-slate-800 rounded">
              <input type="checkbox" className="mt-1" />
              <span>Проверить целостность изоляции всех кабелей (нет трещин, разрывов)</span>
            </div>
            <div className="flex items-start gap-3 p-2 bg-slate-800 rounded">
              <input type="checkbox" className="mt-1" />
              <span>Убедиться, что все электроды припаяны правильно</span>
            </div>
            <div className="flex items-start gap-3 p-2 bg-slate-800 rounded">
              <input type="checkbox" className="mt-1" />
              <span>Проверить сопротивление изоляции (мегаомметр, &gt; 100 МОм)</span>
            </div>
            <div className="flex items-start gap-3 p-2 bg-slate-800 rounded">
              <input type="checkbox" className="mt-1" />
              <span>Убедиться, что батареи полностью заряжены</span>
            </div>
            <div className="flex items-start gap-3 p-2 bg-slate-800 rounded">
              <input type="checkbox" className="mt-1" />
              <span>Проверить работу системы охлаждения (вентиляторы вращаются)</span>
            </div>
            <div className="flex items-start gap-3 p-2 bg-slate-800 rounded">
              <input type="checkbox" className="mt-1" />
              <span>Убедиться, что фильтр озона установлен и работает</span>
            </div>
            <div className="flex items-start gap-3 p-2 bg-slate-800 rounded">
              <input type="checkbox" className="mt-1" />
              <span>Проверить калибровку IMU (акселерометр показывает 1g вверх)</span>
            </div>
            <div className="flex items-start gap-3 p-2 bg-slate-800 rounded">
              <input type="checkbox" className="mt-1" />
              <span>Убедиться, что все 10 инверторов синхронизированы</span>
            </div>
            <div className="flex items-start gap-3 p-2 bg-slate-800 rounded">
              <input type="checkbox" className="mt-1" />
              <span>Надеть защитное оборудование (перчатки, очки, маска от озона)</span>
            </div>
            <div className="flex items-start gap-3 p-2 bg-slate-800 rounded">
              <input type="checkbox" className="mt-1" />
              <span>Убедиться, что помещение хорошо вентилируется</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-red-400">Процедура первого запуска</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300 text-sm">
          <ol className="space-y-3 ml-4">
            <li><strong>Шаг 1:</strong> Включить вентиляцию и фильтр озона</li>
            <li><strong>Шаг 2:</strong> Надеть защитное оборудование</li>
            <li><strong>Шаг 3:</strong> Подключить батареи (светодиод должен загореться зеленым)</li>
            <li><strong>Шаг 4:</strong> Включить контроллер (нажать кнопку POWER на 2 секунды)</li>
            <li><strong>Шаг 5:</strong> Подождать 5 секунд для инициализации системы</li>
            <li><strong>Шаг 6:</strong> Нажать кнопку START (светодиод станет желтым)</li>
            <li><strong>Шаг 7:</strong> Постепенно увеличивать PWM на 10% каждые 5 секунд</li>
            <li><strong>Шаг 8:</strong> При достижении 50% PWM платформа должна оторваться от земли</li>
            <li><strong>Шаг 9:</strong> Продолжать увеличивать PWM до 80% для стабилизации</li>
            <li><strong>Шаг 10:</strong> Поддерживать 80% PWM в течение 10 минут для проверки</li>
            <li><strong>Шаг 11:</strong> Постепенно уменьшать PWM на 10% каждые 5 секунд</li>
            <li><strong>Шаг 12:</strong> При достижении 0% нажать кнопку STOP</li>
            <li><strong>Шаг 13:</strong> Отключить контроллер</li>
            <li><strong>Шаг 14:</strong> Отключить батареи</li>
            <li><strong>Шаг 15:</strong> Дождаться охлаждения системы (30 минут)</li>
          </ol>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-red-400">Защита от озона</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300 text-sm">
          <p>
            Коронный разряд на электродах производит озон (O₃) — токсичный газ. При концентрации выше 0.1 ppm озон опасен для здоровья.
          </p>
          <div className="bg-slate-800 p-4 rounded space-y-3">
            <p className="font-semibold text-red-300">Меры защиты:</p>
            <ul className="space-y-2">
              <li>✓ <strong>Фильтр озона:</strong> Активированный уголь + каталитический фильтр (удаляет 99.9% озона)</li>
              <li>✓ <strong>Вентиляция:</strong> Минимум 10 воздухообменов в час (система вытяжки)</li>
              <li>✓ <strong>Датчик озона:</strong> Контролирует концентрацию в реальном времени (целевой уровень &lt; 0.05 ppm)</li>
              <li>✓ <strong>Маска от озона:</strong> При концентрации &gt; 0.1 ppm надеть маску с активированным углем</li>
              <li>✓ <strong>Время работы:</strong> Ограничить непрерывную работу до 30 минут</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-red-400">Аварийное отключение (E-Stop)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300 text-sm">
          <p>
            <strong>E-Stop</strong> — это кнопка аварийного отключения, которая немедленно отключает всю систему.
          </p>
          <div className="bg-slate-800 p-4 rounded space-y-3">
            <p className="font-semibold text-red-300">Процедура E-Stop:</p>
            <ol className="list-decimal list-inside space-y-2">
              <li>Нажать красную кнопку E-Stop (расположена на левой стороне платформы)</li>
              <li>Все инверторы немедленно отключаются (в течение 1 мс)</li>
              <li>Платформа начинает падать (тяга = 0)</li>
              <li>Контроллер записывает причину отключения в память</li>
              <li>Светодиод мигает красным</li>
            </ol>
          </div>
          <p className="mt-4 text-xs font-mono bg-slate-800 p-3 rounded">
            Время отклика: &lt; 1 мс (аппаратное отключение, не зависит от программного обеспечения)
          </p>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-red-400">Матрица рисков</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-slate-300">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-2 text-red-300">Риск</th>
                  <th className="text-center py-2 text-red-300">Вероятность</th>
                  <th className="text-center py-2 text-red-300">Последствия</th>
                  <th className="text-left py-2 text-red-300">Минимизация</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-800">
                  <td className="py-2">Пробой изоляции</td>
                  <td className="text-center">Средняя</td>
                  <td className="text-center">Критичные</td>
                  <td>Проверка мегаомметром перед каждым запуском</td>
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-2">Перегрев GaN-транзисторов</td>
                  <td className="text-center">Средняя</td>
                  <td className="text-center">Критичные</td>
                  <td>Система охлаждения с датчиком температуры</td>
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-2">Детонация Li-Po батареи</td>
                  <td className="text-center">Низкая</td>
                  <td className="text-center">Критичные</td>
                  <td>Защита от перезарядки, контроль температуры</td>
                </tr>
                <tr className="border-b border-slate-800">
                  <td className="py-2">Озоновое отравление</td>
                  <td className="text-center">Средняя</td>
                  <td className="text-center">Серьезные</td>
                  <td>Фильтр озона, вентиляция, датчик озона</td>
                </tr>
                <tr>
                  <td className="py-2">Потеря стабилизации</td>
                  <td className="text-center">Низкая</td>
                  <td className="text-center">Серьезные</td>
                  <td>Тестирование ПИД-параметров, резервные системы</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default HoverboardGuide;
