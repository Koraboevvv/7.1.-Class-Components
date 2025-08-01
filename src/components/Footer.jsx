import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
        <div>
          <h4 className="text-white font-semibold mb-2">О нас</h4>
          <p className="text-gray-400">
            Мы создаём простые и удобные React-приложения с Tailwind. Спасибо за поддержку!
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Навигация</h4>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-white transition">Главная</a></li>
            <li><a href="#" className="hover:text-white transition">О проекте</a></li>
            <li><a href="#" className="hover:text-white transition">Контакты</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Контакты</h4>
          <p>Email: bexruzkarabaev@gmail.com</p>
          <p>Телефон: +998 97 198 08 36</p>
        </div>
      </div>

      <div className="mt-8 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} My App. Все права защищены.
      </div>
    </footer>
  );
};

export default Footer;
