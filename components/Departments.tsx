import { 
  Shield, 
  FileSearch, 
  Wifi, 
  Scale, 
  Fingerprint, 
  Radio 
} from 'lucide-react';

export function Departments() {
  const departments = [
    {
      icon: Shield,
      name: 'Управление контрразведки',
      description: 'Выявление, предупреждение и пресечение разведывательной деятельности иностранных спецслужб.',
    },
    {
      icon: FileSearch,
      name: 'Управление по борьбе с терроризмом',
      description: 'Предупреждение, выявление и пресечение террористической деятельности на территории РФ.',
    },
    {
      icon: Wifi,
      name: 'Центр информационной безопасности',
      description: 'Обеспечение безопасности информационных систем и защита от кибератак.',
    },
    {
      icon: Scale,
      name: 'Управление по борьбе с коррупцией',
      description: 'Выявление и пресечение коррупционных правонарушений в органах государственной власти.',
    },
    {
      icon: Fingerprint,
      name: 'Криминалистический центр',
      description: 'Проведение экспертиз и исследований в рамках оперативно-розыскной деятельности.',
    },
    {
      icon: Radio,
      name: 'Управление «К»',
      description: 'Борьба с преступлениями в сфере высоких технологий и компьютерной информации.',
    },
  ];

  return (
    <section id="departments" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4">Управления и подразделения</h2>
          <p className="text-slate-600 max-w-3xl mx-auto">
            ФСБ России включает в себя специализированные управления и подразделения, 
            каждое из которых решает определённый круг задач в области безопасности государства.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept) => {
            const Icon = dept.icon;
            return (
              <div
                key={dept.name}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-blue-600"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-2">{dept.name}</h3>
                    <p className="text-slate-600">{dept.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
