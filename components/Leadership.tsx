import { Award, Mail, Phone, Users } from 'lucide-react';

export function Leadership() {
  const director = {
    name: 'Матвиенко Валентин Иванович',
    position: 'Директор ФСБ России',
    rank: 'Генерал армии',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NTg2MDAxNnww&ixlib=rb-4.1.0&q=80&w=1080',
    bio: 'Генерал армии Матвиенко В.И. возглавляет Федеральную службу безопасности Российской Федерации с 2020 года. Прошёл путь от оперативного сотрудника до руководителя ведомства, продемонстрировав выдающиеся организаторские способности и преданность служению Отечеству.',
    achievements: [
      'Герой Российской Федерации (2019)',
      'Орден "За заслуги перед Отечеством" I степени',
      'Медаль "За отличие в охране общественного порядка"',
      'Орден Мужества (дважды)',
    ],
    career: [
      { year: '1995-2000', position: 'Оперативный сотрудник Управления контрразведки' },
      { year: '2000-2008', position: 'Начальник отдела по борьбе с терроризмом' },
      { year: '2008-2015', position: 'Заместитель директора Центра специальных операций' },
      { year: '2015-2020', position: 'Первый заместитель директора ФСБ России' },
      { year: '2020-настоящее время', position: 'Директор ФСБ России' },
    ],
    education: [
      'Академия ФСБ России (с отличием)',
      'Военная академия Генерального штаба ВС РФ',
      'Кандидат юридических наук',
    ],
  };

  const deputies = [
    {
      id: 1,
      name: 'Иванов Сергей Петрович',
      position: 'Первый заместитель директора ФСБ',
      rank: 'Генерал-полковник',
      responsibility: 'Контрразведывательная деятельность',
    },
    {
      id: 2,
      name: 'Соколов Андрей Викторович',
      position: 'Заместитель директора ФСБ',
      rank: 'Генерал-лейтенант',
      responsibility: 'Борьба с терроризмом и экстремизмом',
    },
    {
      id: 3,
      name: 'Морозов Дмитрий Александрович',
      position: 'Заместитель директора ФСБ',
      rank: 'Генерал-лейтенант',
      responsibility: 'Информационная безопасность',
    },
  ];

  return (
    <section id="leadership" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4">Руководство ФСБ России</h2>
          <p className="text-slate-600 max-w-3xl mx-auto">
            Высшее руководство Федеральной службы безопасности Российской Федерации
          </p>
        </div>

        {/* Директор */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-slate-50 to-white border-2 border-red-200 rounded-lg overflow-hidden shadow-xl">
            <div className="bg-gradient-to-r from-red-700 to-red-600 text-white px-8 py-4">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-yellow-300" />
                <div>
                  <h3 className="text-white text-2xl">{director.position}</h3>
                  <p className="text-red-100 text-sm">{director.rank}</p>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 p-8">
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <div className="aspect-[3/4] bg-slate-200 rounded-lg overflow-hidden mb-4 shadow-lg">
                    <img 
                      src={director.image} 
                      alt={director.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center bg-slate-50 p-4 rounded-lg">
                    <h3 className="mb-1">{director.name}</h3>
                    <p className="text-slate-600">{director.rank}</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h4 className="mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-red-600" />
                    Биография
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    {director.bio}
                  </p>
                </div>

                <div>
                  <h4 className="mb-3">Образование</h4>
                  <ul className="space-y-2">
                    {director.education.map((edu, index) => (
                      <li key={index} className="flex items-start gap-2 text-slate-600">
                        <span className="text-red-600 mt-1">•</span>
                        <span>{edu}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3">Служебный путь</h4>
                  <div className="space-y-3">
                    {director.career.map((item, index) => (
                      <div key={index} className="flex gap-4 border-l-2 border-red-600 pl-4 py-1">
                        <span className="text-slate-500 min-w-[140px]">{item.year}</span>
                        <span className="text-slate-700">{item.position}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-3 flex items-center gap-2">
                    <Award className="w-5 h-5 text-yellow-600" />
                    Награды и заслуги
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {director.achievements.map((achievement, index) => (
                      <div key={index} className="bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 rounded-lg p-3">
                        <p className="text-slate-700 text-sm">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Заместители */}
        <div>
          <h3 className="text-center mb-8">Заместители директора</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {deputies.map((deputy) => (
              <div 
                key={deputy.id}
                className="bg-white border-2 border-slate-200 rounded-lg overflow-hidden hover:border-red-300 transition-colors shadow-md"
              >
                <div className="bg-gradient-to-r from-slate-700 to-slate-600 text-white px-6 py-4">
                  <p className="text-sm text-slate-300">{deputy.rank}</p>
                  <h4 className="text-white mt-1">{deputy.name}</h4>
                </div>
                <div className="p-6">
                  <div className="mb-4">
                    <p className="text-sm text-slate-500 mb-1">Должность</p>
                    <p className="text-slate-700">{deputy.position}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Направление</p>
                    <p className="text-slate-700">{deputy.responsibility}</p>
                  </div>
                </div>
                <div className="bg-slate-50 px-6 py-3 border-t border-slate-200">
                  <div className="flex gap-4 text-sm text-slate-600">
                    <a href="#contact" className="flex items-center gap-1 hover:text-red-600 transition-colors">
                      <Mail className="w-4 h-4" />
                      Email
                    </a>
                    <a href="#contact" className="flex items-center gap-1 hover:text-red-600 transition-colors">
                      <Phone className="w-4 h-4" />
                      Связаться
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <p className="text-slate-700">
              Для изменения информации о заместителях директора или добавления новых руководителей 
              обратитесь к администратору сайта через форму обращения.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
