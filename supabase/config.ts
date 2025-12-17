// Конфигурация Supabase с поддержкой переменных окружения для деплоя
import { projectId, publicAnonKey } from './info';

// Получение URL Supabase (из переменных окружения или из info.tsx)
export const getSupabaseUrl = (): string => {
  // На продакшене Vercel подставит переменные окружения
  if (import.meta.env.VITE_SUPABASE_URL) {
    return import.meta.env.VITE_SUPABASE_URL;
  }
  // В разработке используем значения из info.tsx
  return `https://${projectId}.supabase.co`;
};

// Получение Anon Key Supabase (из переменных окружения или из info.tsx)
export const getSupabaseAnonKey = (): string => {
  // На продакшене Vercel подставит переменные окружения
  if (import.meta.env.VITE_SUPABASE_ANON_KEY) {
    return import.meta.env.VITE_SUPABASE_ANON_KEY;
  }
  // В разработке используем значения из info.tsx
  return publicAnonKey;
};

// Получение Project ID для URL функций
export const getSupabaseProjectId = (): string => {
  const url = getSupabaseUrl();
  // Извлекаем project ID из URL (например, https://xxx.supabase.co -> xxx)
  const match = url.match(/https:\/\/([^.]+)\.supabase\.co/);
  return match ? match[1] : projectId;
};
