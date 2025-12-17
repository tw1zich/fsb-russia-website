import { ImageWithFallback } from './figma/ImageWithFallback';
import { GraduationCap, BookOpen, Award, Users } from 'lucide-react';

export function Academy() {
  const programs = [
    {
      icon: GraduationCap,
      title: 'Высшее образование',
      description: 'Специалитет по направлениям: правоохранительная деятельность, информационная безопасность, оперативно-розыскная деятельность.',
      duration: '5 лет',
    },
    {
      icon: BookOpen,
      title: 'Повышение квалификации',
      description: 'Программы для действующих сотрудников по новейшим методам работы и современным угрозам безопасности.',
      duration: '1-6 месяцев',
    },
    {
      icon: Award,
      title: 'Специальная подготовка',
      description: 'Курсы тактико-специальной, огневой и физической подготовки для оперативных сотрудников.',
      duration: '3-12 месяцев',
    },
  ];

  const requirements = [
    'Гражданство Российской Федерации',
    'Возраст от 18 до 35 лет',
    'Высшее образование или полное среднее образование',
    'Отсутствие судимостей',
    'Годность по состоянию здоровья',
    'Успешное прохождение вступительных испытаний',
  ];

  return (
    <section id="academy" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4">Академия ФСБ России</h2>
          <p className="text-slate-600 max-w-3xl mx-auto">
            Академия ФСБ России осуществляет подготовку высококвалифицированных специалистов 
            в области обеспечения национальной безопасности, контрразведки и борьбы с терроризмом.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <ImageWithFallback
              src="https://i.yapx.ru/cWdgY.png"
              alt="Академия ФСБ"
              className="w-full h-[400px] object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="mb-6">О нашей академии</h3>
            <p className="text-slate-600 mb-4">
              Академия ФСБ России — ведущее учебное заведение по подготовке специалистов 
              в области обеспечения национальной безопасности. Наши выпускники служат 
              в различных подразделениях ФСБ по всей территории Российской Федерации.
            </p>
            <p className="text-slate-600 mb-6">
              Академия оснащена современным учебным оборудованием, специализированными 
              полигонами и тренажёрными комплексами. Преподавательский состав включает 
              опытных сотрудников и ведущих специалистов в области безопасности.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="text-slate-700">2,500+ студентов</span>
              </div>
              <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded">
                <Award className="w-5 h-5 text-blue-600" />
                <span className="text-slate-700">98% трудоустройство</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-center mb-8">Образовательные программы</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program) => {
              const Icon = program.icon;
              return (
                <div
                  key={program.title}
                  className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-lg border-2 border-blue-200 hover:border-blue-400 transition-colors"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm">
                      {program.duration}
                    </span>
                  </div>
                  <h4 className="mb-3">{program.title}</h4>
                  <p className="text-slate-600">{program.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-lg p-8 text-white">
          <h3 className="text-center mb-8 text-white">Требования к поступающим</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {requirements.map((req, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-slate-100">{req}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href="#contact"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded transition-colors"
            >
              Подать заявку на поступление
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}