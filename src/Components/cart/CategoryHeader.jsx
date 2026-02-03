import { useState } from 'react';

const CategoryHeader = () => {
    const [isOpen, setIsOpen] = useState(false); // Dropdown ochilib-yopilishi uchun
    const [selected, setSelected] = useState('Категории'); // Tanlangan kategoriya nomi

    const categories = ['Квартиры', 'Дома', 'Участки', 'Коммерческая'];

    return (
        <div className="max-w-[1200px] mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-gray-800 pb-4">
                
                {/* 1. Kategoriya Dropdown */}
                <div className="relative">
                    <button 
                        onClick={() => setIsOpen(!isOpen)}
                        className="bg-[#E92B43] text-white px-6 py-2.5 rounded-full flex items-center gap-3 min-w-[180px] justify-between font-bold text-sm transition-all active:scale-95"
                    >
                        {selected}
                        <svg className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>

                    {/* Dropdown menyusi */}
                    {isOpen && (
                        <div className="absolute top-full left-0 mt-2 w-full bg-[#1A1A1A] border border-gray-800 rounded-xl overflow-hidden z-50 shadow-2xl">
                            {categories.map((cat) => (
                                <button 
                                    key={cat}
                                    onClick={() => {
                                        setSelected(cat);
                                        setIsOpen(false);
                                    }}
                                    className="w-full text-left px-6 py-3 text-gray-300 hover:bg-[#E92B43] hover:text-white transition-colors text-sm"
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* 2. Markazdagi Matn */}
                <div className="text-center">
                    <h2 className="text-white text-[14px] md:text-[16px] font-bold tracking-wider uppercase leading-tight">
                        ВЫБИРАЙТЕ КВАРТИРУ ДЛЯ ЖИЗНИ ИЛИ ИНВЕСТИЦИЙ.
                    </h2>
                    <div className="mt-1">
                        <span className="text-gray-400 text-[12px] uppercase">ПРЕДЛОЖЕНИЕ ДОСТУПНЫ</span>
                        <span className="ml-2 bg-[#E92B43] text-white text-[12px] px-3 py-0.5 font-bold rounded">К ПОКУПКЕ ПРЯМО СЕЙЧАС</span>
                    </div>
                </div>

                {/* 3. O'ng tarafdagi Link */}
                <a href="#" className="text-gray-400 hover:text-white text-sm font-medium border-b border-gray-400 hover:border-white transition-all pb-0.5">
                    Смотреть больше
                </a>

            </div>
        </div>
    );
};

export default CategoryHeader;