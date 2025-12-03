import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-brand.navy p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-white text-lg font-bold">القمة للاستثمار</div>
        <ul className="flex space-x-4">
          <li>
            <a href="/" className="text-white hover:text-brand.gold">الرئيسية</a>
          </li>
          <li>
            <a href="/about" className="text-white hover:text-brand.gold">عن الشركة</a>
          </li>
          <li>
            <a href="/services" className="text-white hover:text-brand.gold">الخدمات</a>
          </li>
          <li>
            <a href="/contact" className="text-white hover:text-brand.gold">اتصل بنا</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;