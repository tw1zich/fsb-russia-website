import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Departments } from './components/Departments';
import { Leadership } from './components/Leadership';
import { Academy } from './components/Academy';
import { PressService } from './components/PressService';
import { MostWanted } from './components/MostWanted';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AdminContacts } from './components/AdminContacts';
import { useState } from 'react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'admin'>('home');

  // Проверка URL hash для прямой навигации
  if (typeof window !== 'undefined' && window.location.hash === '#admin-panel' && currentPage !== 'admin') {
    setCurrentPage('admin');
  }

  if (currentPage === 'admin') {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 text-white p-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="https://i.yapx.ru/cWdIf.png" 
                alt="Logo" 
                className="w-10 h-10 object-contain"
              />
              <h1 className="text-xl">ФСБ России - Администрирование</h1>
            </div>
            <button
              onClick={() => setCurrentPage('home')}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded transition-colors"
            >
              На главную
            </button>
          </div>
        </div>
        <AdminContacts />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header onAdminClick={() => setCurrentPage('admin')} />
      <Hero />
      <About />
      <Departments />
      <Leadership />
      <Academy />
      <PressService />
      <MostWanted />
      <Contact />
      <Footer />
    </div>
  );
}