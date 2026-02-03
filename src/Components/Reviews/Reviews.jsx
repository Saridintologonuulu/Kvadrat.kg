import React, { useState } from 'react';

const Reviews = () => {
    // Qaysi karta aktivligini boshqarish uchun index
    const [activeIndex, setActiveIndex] = useState(1);

    const reviews = [
        {
            id: 0,
            name: "Валерия Кронцова",
            username: "@Krocval",
            text: "Очень довольно услугами компании по подбору домов. Специалисты понимают все мои пожелания и требования к будущему жилью , быстро находят ....",
            avatar: "https://randomuser.me/api/portraits/women/1.jpg",
        },
        {
            id: 1,
            name: "Даниэль Петров",
            username: "@danlevron",
            text: "Очен благодарен компании за отличный сервис по подбору дома! Сотрудники профессионально и внимательно подошли к моим требованием и ....",
            avatar: "https://randomuser.me/api/portraits/men/2.jpg",
        },
        {
            id: 2,
            name: "Лиза Петренко",
            username: "@lizokk",
            text: "Очень рада что обратилась за помощью в подборе дома компании. Они не только предложили мне отличные варианты по моим критериям но и ....",
            avatar: "https://randomuser.me/api/portraits/women/3.jpg",
        }
    ];

    // O'ng tugma funksiyasi
    const nextSlide = () => {
        setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    };

    // Chap tugma funksiyasi
    const prevSlide = () => {
        setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
    };

    return (
        <section className="bg-[#0a0a0a] py-20 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto text-center">
                
                <h2 className="text-white text-3xl md:text-4xl font-bold uppercase tracking-widest mb-4">
                    Что говорят <span className="bg-[#E31E24] px-4 py-1 rounded ml-2">люди</span>
                </h2>
                <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto mb-16">
                    В данном сервисе мы уже собрали для вас отзывы от наших клиентов
                </p>

                {/* Kartalar gridi */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 items-center">
                    {reviews.map((item, index) => {
                        const isActive = index === activeIndex;
                        return (
                            <div 
                                key={item.id}
                                onClick={() => setActiveIndex(index)} // Kartaga bossa ham tanlanadi
                                className={`p-8 rounded-xl text-left cursor-pointer transition-all duration-500 ${
                                    isActive 
                                    ? 'bg-[#E31E24] scale-105 shadow-[0_20px_50px_rgba(227,30,36,0.3)] z-10 opacity-100' 
                                    : 'bg-[#151515] opacity-40 hover:opacity-60 scale-95'
                                }`}
                            >
                                <div className="flex items-center mb-6">
                                    <img 
                                        src={item.avatar} 
                                        alt={item.name} 
                                        className="w-14 h-14 rounded-full border-2 border-gray-600 object-cover mr-4"
                                    />
                                    <div>
                                        <h4 className="text-white font-bold text-lg">{item.name}</h4>
                                        <span className={`${isActive ? 'text-red-200' : 'text-gray-400'} text-sm`}>
                                            {item.username}
                                        </span>
                                    </div>
                                </div>
                                
                                <p className={`text-sm leading-relaxed mb-8 h-20 overflow-hidden ${isActive ? 'text-white' : 'text-gray-300'}`}>
                                    {item.text}
                                </p>

                                <div className={`text-[11px] uppercase font-bold border-t pt-4 flex justify-between items-center ${
                                    isActive ? 'border-red-400 text-white' : 'border-gray-800 text-gray-500'
                                }`}>
                                    <span>Посмотрите больше квартир</span>
                                    <span>→</span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Slider tugmalari */}
                <div className="flex justify-center gap-6">
                    {/* Chapga */}
                    <button 
                        onClick={prevSlide}
                        className="w-14 h-14 border border-gray-700 rounded-full flex items-center justify-center text-white hover:bg-[#E31E24] hover:border-[#E31E24] transition-all active:scale-90"
                    >
                        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* O'ngga */}
                    <button 
                        onClick={nextSlide}
                        className="w-14 h-14 border border-gray-700 rounded-full flex items-center justify-center text-white hover:bg-[#E31E24] hover:border-[#E31E24] transition-all active:scale-90"
                    >
                        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

            </div>
        </section>
    );
};

export default Reviews;