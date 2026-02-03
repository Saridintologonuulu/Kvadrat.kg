import React from 'react'
import images1 from '../../Pages/img/Rectangle 6.png'
import images2 from '../../Pages/img/rectangle 7.png'
import images3 from '../../Pages/img/Rectangle 8.png'

function AdvantageSection() {
    return (
        <section className="w-full bg-[#0A0A0A] py-20 px-4">
            <div className="max-w-[1200px] relative mx-auto">

                <div className="flex justify-center mb-16">
                    <button className="bg-[#FF3B30] hover:bg-[#d32f27] text-white px-10 py-3 rounded-full font-bold text-sm uppercase tracking-widest transition-all active:scale-95">
                        Смотреть все
                    </button>
                </div>


                <div className="flex justify-end  px-4">
                    <p className="text-white text-[18px] md:text-[24px] font-bold uppercase leading-tight max-w-[700px] text-left">
                        3 АРГУМЕНТА ПОЧЕМУ ВАМ СТОИТ ДОВЕРИТЬ РЕШЕНИЕ ВАШЕГО КВАРТИРНОГО ВОПРОСА
                        <span className="bg-[#FF3B30] text-white px-2 py-1 ml-2 inline-block">ИМЕННО НАМ</span>
                    </p>
                </div>
                {/* 3. Kartochkalar */}
                <div className="flex flex-col md:flex-row gap-8 items-start">

                    {/* 1-Kartochka */}
                    <div className="relative w-full md:w-1/3 overflow-hidden h-[480px] shadow-2xl">
                        <img src={images1} className="w-full h-full object-cover" alt="15 years" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 pb-12 flex flex-col justify-end">
                            <h3 className="text-white text-xl font-bold mb-3 uppercase">15 лет опыта</h3>
                            <h3 className="text-gray-300  leading-relaxed">
                                Наша цель - решить любую вашу задачу по недвижимости, какой бы сложной она не была. В максимально сжатые сроки.
                            </h3>
                        </div>
                    </div>

                    {/* 2-Kartochka (QIZIL GRADIENT VA MATN PASTDA) */}
                    <div className="relative w-full md:w-1/3  overflow-hidden h-[480px] md:mt-24   ">
                        <img src={images2} className="w-full h-full object-cover" alt="Care" />
                        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#B31D1D] via-[#B31D1D]/80 to-transparent p-8 pb-10 flex flex-col justify-end">
                            <h3 className="text-white text-xl font-bold mb-3 leading-tight uppercase">
                                По-человечески-внимательно относимся к клиентам
                            </h3>
                            <p className="text-white text-[13px] leading-relaxed font-light opacity-90">
                                Команда специалистов по недвижимости, брокеров, юристов ТОП- уровня проведет вас за руку по сделке.
                            </p>
                        </div>
                    </div>

                    {/* 3-Kartochka */}
                    <div className="relative w-full md:w-1/3 overflow-hidden h-[480px] md:mt-48 shadow-2xl">
                        <img src={images3} className="w-full h-full object-cover grayscale" alt="Honesty" />
                        <div className="absolute inset-0 bg-gradient-to-t  to-transparent p-8 pb-12 flex flex-col justify-end">
                            <h3 className="text-white text-xl font-bold mb-3 uppercase">Честны и открыты в работе</h3>
                            <p className="text-gray-300 text-[13px] leading-relaxed font-light">
                                Гарантируем юридическую чистоту сделок, состоим в Гильдии риэлторов Бишкека.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default AdvantageSection