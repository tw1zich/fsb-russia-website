import { useState, useEffect } from 'react';
import { getSupabaseProjectId, getSupabaseAnonKey } from '../utils/supabase/config';
import { FileText, Calendar, Mail, User, Tag, TrendingUp, X } from 'lucide-react';

interface ContactSubmission {
  name: string;
  email: string;
  category: string;
  message: string;
  timestamp: string;
}

interface Stats {
  total: number;
  today: number;
  byCategory: Record<string, number>;
}

export function AdminContacts() {
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categoryMap: Record<string, string> = {
    tip: 'Сообщить информацию',
    terrorism: 'Терроризм',
    espionage: 'Шпионаж',
    cybercrime: 'Киберпреступность',
    extremism: 'Экстремизм',
    corruption: 'Коррупция',
    other: 'Другое',
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin2024') {
      setIsAuthenticated(true);
    } else {
      alert('Неверный пароль');
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const projectId = getSupabaseProjectId();
      const anonKey = getSupabaseAnonKey();
      
      // Загружаем обращения
      const contactsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fe473f29/get-contacts`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${anonKey}`,
          },
        }
      );
      
      const contactsResult = await contactsResponse.json();
      if (contactsResult.success) {
        setContacts(contactsResult.data || []);
      }

      // Загружаем статистику
      const statsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fe473f29/stats`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${anonKey}`,
          },
        }
      );
      
      const statsResult = await statsResponse.json();
      setStats(statsResult);
    } catch (error) {
      console.error('Error loading data:', error);
      alert('Ошибка загрузки данных');
    } finally {
      setLoading(false);
    }
  };

  const filteredContacts = filterCategory === 'all' 
    ? contacts 
    : contacts.filter(c => c.category === filterCategory);

  if (!isAuthenticated) {
    return (
      <section className="py-20 bg-slate-50 min-h-screen flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h2 className="mb-2">Панель обращений</h2>
              <p className="text-slate-600">Введите пароль для доступа</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-password" className="block text-slate-700 mb-2">
                  Пароль администратора
                </label>
                <input
                  type="password"
                  id="admin-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="Введите пароль"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded transition-colors"
              >
                Войти
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="py-20 bg-slate-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Загрузка данных...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="mb-2">Панель обращений</h2>
            <p className="text-slate-600">Просмотр и управление обращениями граждан</p>
          </div>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded transition-colors"
          >
            <X className="w-4 h-4" />
            Выход
          </button>
        </div>

        {/* Статистика */}
        {stats && (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-slate-600 text-sm">Всего обращений</p>
                  <p className="text-2xl">{stats.total}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-slate-600 text-sm">Сегодня</p>
                  <p className="text-2xl">{stats.today}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <Tag className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-slate-600 text-sm">Категорий</p>
                  <p className="text-2xl">{Object.keys(stats.byCategory).length}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Фильтр */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center gap-4 flex-wrap">
            <label className="text-slate-700">Фильтр по категории:</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Все категории ({contacts.length})</option>
              {Object.entries(categoryMap).map(([key, label]) => {
                const count = contacts.filter(c => c.category === key).length;
                return (
                  <option key={key} value={key}>
                    {label} ({count})
                  </option>
                );
              })}
            </select>
            <button
              onClick={loadData}
              className="ml-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
            >
              Обновить
            </button>
          </div>
        </div>

        {/* Список обращений */}
        <div className="space-y-6">
          {filteredContacts.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-600">Обращений пока нет</p>
            </div>
          ) : (
            filteredContacts.map((contact, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                      {categoryMap[contact.category] || contact.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Calendar className="w-4 h-4" />
                    {new Date(contact.timestamp).toLocaleString('ru-RU', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-700">
                      <strong>Имя:</strong> {contact.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-700">
                      <strong>Email:</strong> {contact.email}
                    </span>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <p className="text-slate-600 whitespace-pre-wrap">{contact.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}