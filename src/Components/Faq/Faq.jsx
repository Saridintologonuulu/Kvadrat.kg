import React, { useState } from 'react';

const Faq = () => {
    // Qaysi savol ochiqligini saqlash uchun state
    const [activeIndex, setActiveIndex] = useState(1); // Standart holatda 2-savol ochiq turishi uchun (rasmdagidek)

    const faqData = [
        { id: 0, question: "А как у вас консультироваться?" },
        { id: 1, question: "А как у вас консультироваться?", answer: "Lorem ipsum dolor sit amet consectetur. Arcu pellentesque id sit eu duis. Dui non sed morbi sed mauris. Purus quis." },
        { id: 2, question: "А как у вас консультироваться?" },
        { id: 3, question: "А как у вас консультироваться?" },
        { id: 4, question: "А как у вас консультироваться?" },
        { id: 5, question: "А как у вас консультироваться?" },
    ];

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="bg-[#0a0a0a] py-20 px-4">
            <div className="max-w-[968px] mx-auto bg-[#1c1c1c] rounded-lg p-8 md:p-12 border border-gray-800 shadow-2xl">
                
                <h2 className="text-white text-xl md:text-2xl font-bold text-center mb-12 uppercase tracking-wider">
                    Часто задаваемые вопросы
                </h2>

                <div className="space-y-0">
                    {faqData.map((item, index) => (
                        <div key={item.id} className="border-b border-gray-700 last:border-none">
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="w-full py-6 flex justify-between items-center text-left hover:opacity-80 transition-opacity"
                            >
                                <span className={`text-white text-lg md:text-xl font-medium ${activeIndex === index ? 'opacity-100' : 'opacity-90'}`}>
                                    {item.question}
                                </span>
                                
                                {/* Plus/Minus belgisi */}
                                <span className="text-white text-3xl font-light ml-4">
                                    {activeIndex === index ? '−' : '+'}
                                </span>
                            </button>

                            {/* Javob qismi (faqat ochiq bo'lsa ko'rinadi) */}
                            <div 
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                                    activeIndex === index ? 'max-h-40 pb-6' : 'max-h-0'
                                }`}
                            >
                                <p className="text-gray-400 text-base leading-relaxed max-w-[550px]">
                                    {item.answer || "Lorem ipsum dolor sit amet consectetur. Arcu pellentesque id sit eu duis. Dui non sed morbi sed mauris. Purus quis."}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Faq;