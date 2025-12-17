import { Shield } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-10 h-10" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Щит */}
                <path d="M50 10 L80 25 L80 50 Q80 75 50 90 Q20 75 20 50 L20 25 Z" fill="#DC2626" stroke="#B91C1C" strokeWidth="2"/>
                {/* Звезда */}
                <path d="M50 30 L54 42 L66 42 L56 50 L60 62 L50 54 L40 62 L44 50 L34 42 L46 42 Z" fill="#FCD34D"/>
                {/* Мечи перекрещенные */}
                <rect x="35" y="45" width="3" height="30" fill="#FCD34D" transform="rotate(-45 50 60)"/>
                <rect x="62" y="45" width="3" height="30" fill="#FCD34D" transform="rotate(45 50 60)"/>
              </svg>
              <span>ФСБ России</span>
            </div>
            <p className="text-slate-300 text-sm">
              Обеспечение безопасности государства, защита конституционного строя и территориальной целостности.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-white">Быстрые ссылки</h4>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">О службе</a></li>
              <li><a href="#departments" className="hover:text-white transition-colors">Управления</a></li>
              <li><a href="#leadership" className="hover:text-white transition-colors">Руководство</a></li>
              <li><a href="#academy" className="hover:text-white transition-colors">Академия</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-white">Информация</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              <li><a href="#wanted" className="hover:text-white transition-colors">Федеральный розыск</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Контакты</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Противодействие терроризму</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Вакансии</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-white">Правовая информация</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Законодательство</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Положение о ФСБ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Доступность</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-blue-200 text-sm">
            <p>© {currentYear} Федеральная служба безопасности Российской Федерации. Все права защищены.</p>
            <p className="text-xs bg-blue-800 px-3 py-1 rounded">
              Это вымышленный сайт для ролевой игры
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}