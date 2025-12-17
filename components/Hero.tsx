import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section id="home" className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1749971496152-f82b5372c730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrcmVtbGluJTIwbW9zY293fGVufDF8fHx8MTc2NTgxMjk1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Москва"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/75 to-slate-900/85"></div>
      </div>
      
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h2 className="mb-6">Федеральная служба безопасности Российской Федерации</h2>
        <p className="text-xl text-slate-100 mb-8">
          Обеспечение безопасности государства, защита конституционного строя, суверенитета 
          и территориальной целостности Российской Федерации
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#contact"
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded transition-colors"
          >
            Сообщить о угрозе
          </a>
          <a
            href="#press"
            className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded transition-colors"
          >
            Пресс-служба
          </a>
        </div>
      </div>
    </section>
  );
}