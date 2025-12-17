import { Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onAdminClick?: () => void;
}

export function Header({ onAdminClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Главная', href: '#home' },
    { name: 'О службе', href: '#about' },
    { name: 'Управления', href: '#departments' },
    { name: 'Руководство', href: '#leadership' },
    { name: 'Академия', href: '#academy' },
    { name: 'Пресс-служба', href: '#press' },
    { name: 'Розыск', href: '#wanted' },
    { name: 'Контакты', href: '#contact' },
  ];

  return (
<header className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 text-white sticky top-0 z-50 shadow-lg">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-20">
      <div className="flex items-center gap-3">
        <div className="relative">
          <img 
            src="https://i.yapx.ru/cWdIf.png" 
            alt="Logo" 
            className="w-12 h-12 object-contain"
          />
            </div>
            <div>
              <h1 className="text-xl">ФСБ России</h1>
              <p className="text-xs text-slate-300">Федеральная служба безопасности</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <nav className="flex gap-6">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </nav>
            {onAdminClick && (
              <button
                onClick={onAdminClick}
                className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm transition-colors"
              >
                Админ
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden pb-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-slate-200 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            {onAdminClick && (
              <button
                onClick={() => {
                  onAdminClick();
                  setIsMenuOpen(false);
                }}
                className="text-left text-red-300 hover:text-red-200 transition-colors"
              >
                Админ-панель обращений
              </button>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}