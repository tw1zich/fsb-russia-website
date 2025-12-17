import { useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Newspaper, Calendar, Clock, Plus, X, Lock, LogOut } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  time: string;
}

export function PressService() {
  const [news, setNews] = useState<NewsItem[]>([
    {
      id: '1',
      title: 'Пресечена деятельность международной террористической группировки',
      content: 'Сотрудники ФСБ России совместно с МВД провели операцию по задержанию членов международной террористической организации. Предотвращена серия готовившихся терактов.',
      date: '15.12.2024',
      time: '14:30',
    },
    {
      id: '2',
      title: 'Раскрыта масштабная схема кибермошенничества',
      content: 'Управление «К» ФСБ России выявило и пресекло деятельность преступной группы, похитившей более 500 миллионов рублей с использованием вредоносного программного обеспечения.',
      date: '14.12.2024',
      time: '11:15',
    },
    {
      id: '3',
      title: 'День сотрудника органов безопасности Российской Федерации',
      content: 'Директор ФСБ России поздравил сотрудников службы с профессиональным праздником и вручил государственные награды отличившимся оперативникам.',
      date: '20.12.2024',
      time: '10:00',
    },
  ]);

  const [isAddingNews, setIsAddingNews] = useState(false);
  const [newNewsItem, setNewNewsItem] = useState({
    title: '',
    content: '',
  });

  // Состояние авторизации
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const ADMIN_PASSWORD = 'admin2024'; // Пароль для администратора

  // Проверка авторизации при загрузке
  useEffect(() => {
    const adminStatus = localStorage.getItem('fsbAdminAuth');
    if (adminStatus === 'true') {
      setIsAdmin(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      localStorage.setItem('fsbAdminAuth', 'true');
      setShowLogin(false);
      setPassword('');
    } else {
      alert('Неверный пароль доступа');
      setPassword('');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('fsbAdminAuth');
    setIsAddingNews(false);
  };

  const handleAddNews = () => {
    if (newNewsItem.title && newNewsItem.content) {
      const now = new Date();
      const date = now.toLocaleDateString('ru-RU');
      const time = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

      const newsItem: NewsItem = {
        id: Date.now().toString(),
        title: newNewsItem.title,
        content: newNewsItem.content,
        date,
        time,
      };

      setNews([newsItem, ...news]);
      setNewNewsItem({ title: '', content: '' });
      setIsAddingNews(false);
    }
  };

  const handleDeleteNews = (id: string) => {
    setNews(news.filter(item => item.id !== id));
  };

  return (
    <section id="press" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4">Пресс-служба ФСБ России</h2>
          <p className="text-slate-600 max-w-3xl mx-auto">
            Официальные новости и пресс-релизы Федеральной службы безопасности Российской Федерации
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h3>Последние новости</h3>
              <div className="flex gap-3">
                {!isAdmin ? (
                  <button
                    onClick={() => setShowLogin(!showLogin)}
                    className="flex items-center gap-2 bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded transition-colors"
                  >
                    <Lock className="w-4 h-4" />
                    Вход для администратора
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => setIsAddingNews(!isAddingNews)}
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors"
                    >
                      {isAddingNews ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      {isAddingNews ? 'Отменить' : 'Добавить новость'}
                    </button>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Выйти
                    </button>
                  </>
                )}
              </div>
            </div>

            {showLogin && !isAdmin && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6 border-2 border-slate-300">
                <h4 className="mb-4">Вход для администратора</h4>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-slate-700 mb-2">Пароль доступа</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Введите пароль"
                      autoFocus
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition-colors"
                  >
                    Войти
                  </button>
                  <p className="text-xs text-slate-500 text-center">
                    Только для сотрудников пресс-службы ФСБ России
                  </p>
                </form>
              </div>
            )}

            {isAddingNews && isAdmin && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6 border-2 border-blue-300">
                <h4 className="mb-4">Новая новость</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-slate-700 mb-2">Заголовок</label>
                    <input
                      type="text"
                      value={newNewsItem.title}
                      onChange={(e) => setNewNewsItem({ ...newNewsItem, title: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Введите заголовок новости"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 mb-2">Содержание</label>
                    <textarea
                      value={newNewsItem.content}
                      onChange={(e) => setNewNewsItem({ ...newNewsItem, content: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Введите текст новости"
                    />
                  </div>
                  <button
                    onClick={handleAddNews}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition-colors"
                  >
                    Опубликовать
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-6">
              {news.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center flex-shrink-0">
                        <Newspaper className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="mb-2">{item.title}</h4>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{item.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{item.time}</span>
                          </div>
                        </div>
                        <p className="text-slate-600">{item.content}</p>
                      </div>
                    </div>
                    {isAdmin && (
                      <button
                        onClick={() => handleDeleteNews(item.id)}
                        className="ml-4 text-slate-400 hover:text-red-600 transition-colors"
                        aria-label="Удалить новость"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <ImageWithFallback
                src="https://i.yapx.ru/cWdgY.png"
                alt="Пресс-конференция"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h4 className="mb-3">Контакты пресс-службы</h4>
                <div className="space-y-2 text-slate-600">
                  <p>Телефон: +7 (495) 224-22-22</p>
                  <p>Email: press@fsb.ru</p>
                  <p>Аккредитация СМИ: media@fsb.ru</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg p-6 text-white">
              <h4 className="mb-3 text-white">Для журналистов</h4>
              <p className="text-blue-100 text-sm mb-4">
                По вопросам аккредитации и получения комментариев обращайтесь в пресс-службу ФСБ России
              </p>
              <a
                href="#contact"
                className="block text-center bg-yellow-400 hover:bg-yellow-300 text-blue-900 py-2 rounded transition-colors"
              >
                Отправить запрос
              </a>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
              <h4 className="mb-3">Важная информация</h4>
              <p className="text-slate-700 text-sm">
                Все материалы, опубликованные на данной странице, носят внутриигровой характер
                и не относятся к реальной деятельности ФСБ России.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}