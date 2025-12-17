import { Phone, Mail, MapPin, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import { getSupabaseProjectId, getSupabaseAnonKey } from '../utils/supabase/config';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'tip',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const projectId = getSupabaseProjectId();
      const anonKey = getSupabaseAnonKey();
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fe473f29/send-contact`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${anonKey}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus('success');
        alert('Спасибо за обращение в ФСБ России. Ваше сообщение успешно отправлено и будет ��ассмотрено сотрудниками службы.');
        setFormData({ name: '', email: '', category: 'tip', message: '' });
      } else {
        console.error('Error submitting form:', result);
        setSubmitStatus('error');
        alert('Ошибка при отправке обращения. Пожалуйста, попробуйте позже или свяжитесь с нами по телефону.');
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitStatus('error');
      alert('Ошибка при отправке обращения. Пожалуйста, попробуйте позже или свяжитесь с нами по телефону.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4">Контакты</h2>
          <p className="text-slate-600 max-w-3xl mx-auto">
            Сообщите о преступлении, предоставьте информацию или свяжитесь с нашей службой. 
            Все обращения рассматриваются конфиденциально.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 mb-8">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-red-900 mb-2">Экстренные ситуации</h3>
                  <p className="text-red-800 mb-3">
                    Если вы стали свидетелем преступления или террористической угрозы, 
                    немедленно звоните по телефону 02.
                  </p>
                  <a
                    href="tel:02"
                    className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded transition-colors"
                  >
                    Позвонить 02
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="mb-1">Телефон доверия</h3>
                  <p className="text-slate-600">+7 (495) 224-95-87</p>
                  <p className="text-sm text-slate-500">Круглосуточно, анонимно</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="mb-1">Антитеррористическая горячая линия</h3>
                  <p className="text-slate-600">+7 (495) 224-22-22</p>
                  <p className="text-sm text-slate-500">Для сообщений о террористических угрозах</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="mb-1">Электронная почта</h3>
                  <p className="text-slate-600">info@fsb.ru</p>
                  <p className="text-sm text-slate-500">Для письменных обращений</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="mb-1">Центральный аппарат</h3>
                  <p className="text-slate-600">ул. Лубянка, д. 2</p>
                  <p className="text-slate-600">Москва, 107031</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <h3 className="mb-6">Форма обращения</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-slate-700 mb-2">
                  Имя (необязательно)
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Вы можете остаться анонимным"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-slate-700 mb-2">
                  Email (необязательно)
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="your.email@example.com"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="category" className="block text-slate-700 mb-2">
                  Категория обращения
                </label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={isSubmitting}
                >
                  <option value="tip">Сообщить информацию</option>
                  <option value="terrorism">Терроризм</option>
                  <option value="espionage">Шпионаж</option>
                  <option value="cybercrime">Киберпреступность</option>
                  <option value="extremism">Экстремизм</option>
                  <option value="corruption">Коррупция</option>
                  <option value="other">Другое</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-slate-700 mb-2">
                  Сообщение
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Пожалуйста, предоставьте максимально подробную информацию..."
                  disabled={isSubmitting}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Отправка...' : 'Отправить обращение'}
              </button>

              <p className="text-sm text-slate-500 text-center">
                Все обращения конфиденциальны и будут рассмотрены оперативными сотрудниками ФСБ России.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}