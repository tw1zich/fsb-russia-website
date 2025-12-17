import { Shield, Users, Globe, Target } from 'lucide-react';

export function About() {
  const stats = [
    { icon: Shield, label: 'Лет службе', value: '30+' },
    { icon: Users, label: 'Сотрудников', value: '200,000+' },
    { icon: Globe, label: 'Региональных управлений', value: '85' },
    { icon: Target, label: 'Предотвращённых угроз', value: '5,000+' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4">О Федеральной службе безопасности</h2>
          <p className="text-slate-600 max-w-3xl mx-auto">
            ФСБ России является федеральным органом исполнительной власти в области обеспечения 
            безопасности Российской Федерации, осуществляющим решение задач по защите и охране 
            государственной границы Российской Федерации, борьбе с терроризмом и экстремизмом.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-3xl text-slate-900 mb-2">{stat.value}</div>
                <div className="text-slate-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
            <h3 className="mb-3">Наша миссия</h3>
            <p className="text-slate-600">
              Обеспечение безопасности государства, защита основ конституционного строя, 
              суверенитета и территориальной целостности Российской Федерации.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
            <h3 className="mb-3">Наши задачи</h3>
            <p className="text-slate-600">
              Контрразведывательная деятельность, борьба с терроризмом и экстремизмом, 
              защита государственной границы и информационная безопасность.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
            <h3 className="mb-3">Наши ценности</h3>
            <p className="text-slate-600">
              Преданность Отечеству, профессионализм, честь и достоинство, неукоснительное 
              соблюдение законности и прав граждан.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
