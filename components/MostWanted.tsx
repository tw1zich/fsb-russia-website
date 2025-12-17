import { AlertCircle } from 'lucide-react';

export function MostWanted() {
  const suspects = [
    {
      id: 1,
      name: 'Дмитрий Соколов',
      charge: 'Терроризм и организация незаконного вооружённого формирования',
      reward: '5,000,000 ₽',
      description: 'Разыскивается за участие в террористической деятельности и организацию незаконного вооружённого формирования на территории РФ.',
      status: 'Вооружён и опасен',
    },
    {
      id: 2,
      name: 'Елена Волкова',
      charge: 'Государственная измена и шпионаж',
      reward: '3,000,000 ₽',
      description: 'Подозревается в передаче секретных сведений иностранным спецслужбам и государственной измене.',
      status: 'Международный розыск',
    },
    {
      id: 3,
      name: 'Алексей Морозов',
      charge: 'Кибертерроризм',
      reward: '4,500,000 ₽',
      description: 'Организатор кибератак на критически важные объекты инфраструктуры Российской Федерации.',
      status: 'Чрезвычайно опасен',
    },
    {
      id: 4,
      name: 'Игорь Петров',
      charge: 'Экстремизм и разжигание межнациональной розни',
      reward: '2,000,000 ₽',
      description: 'Обвиняется в организации экстремистской деятельности и разжигании межнациональной и религиозной вражды.',
      status: 'Скрывается за границей',
    },
  ];

  return (
    <section id="wanted" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 px-4 py-2 rounded-full mb-4">
            <AlertCircle className="w-5 h-5" />
            <span>Особо опасные преступники</span>
          </div>
          <h2 className="mb-4">Федеральный розыск</h2>
          <p className="text-slate-600 max-w-3xl mx-auto">
            Данные лица находятся в федеральном розыске. При наличии информации о их местонахождении 
            незамедлительно сообщите в ФСБ России.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {suspects.map((suspect) => (
            <div
              key={suspect.id}
              className="bg-slate-50 border-2 border-slate-200 rounded-lg overflow-hidden hover:border-red-500 transition-colors"
            >
              <div className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 flex justify-between items-center">
                <span>РОЗЫСК</span>
                <span>Вознаграждение: {suspect.reward}</span>
              </div>
              <div className="p-6">
                <h3 className="mb-2">{suspect.name}</h3>
                <div className="mb-4">
                  <span className="inline-block bg-red-100 text-red-800 px-3 py-1 rounded text-sm">
                    {suspect.charge}
                  </span>
                </div>
                <p className="text-slate-600 mb-4">{suspect.description}</p>
                <div className="flex items-center gap-2 text-red-600">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">{suspect.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-red-50 border-2 border-red-300 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-red-900 mb-2">Внимание!</h4>
              <p className="text-red-800">
                Не пытайтесь задержать данных лиц самостоятельно. Они должны считаться вооружёнными 
                и чрезвычайно опасными. При обнаружении немедленно свяжитесь с правоохранительными органами 
                по телефону 02 или с территориальным управлением ФСБ России.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
