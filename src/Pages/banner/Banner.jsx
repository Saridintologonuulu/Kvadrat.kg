import React from 'react'
import bannerImage from '../img/фон.jpg'
import tg from '../img/телеграм.svg'
import wa from '../img/ватсап.svg'
import ig from '../img/инстаграмм.svg'

function Banner() {
    return (
        <section 
            className="relative mt-22 w-full h-[550px] md:h-[650px] flex items-start bg-cover bg-center bg-no-repeat overflow-hidden"
            style={{ 
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.5)), url(${bannerImage})` 
            }}
        >
            {/* pt-32 yoki pt-40 orqali kontentni pastga tushiramiz */}
            <div className="max-w-[1200px] mx-auto px-6 w-full mt-22 md:pt-44">
                
                {/* Asosiy Sarlavha */}
                <div className="max-w-[750px] mt-10 mb-13">
                    <h1 className="text-white text-3xl md:text-5xl font-bold leading-[1.15] tracking-tight">
                        Агентство недвижимости <br />
                        в Бишкеке полного цикла
                    </h1>
                </div>

                {/* Afzalliklar - Ixcham va chiroyli */}
                <div className="flex flex-wrap items-center gap-y-3 gap-x-10 mb-19">
                    <div className="flex items-center gap-2.5">
                        <div className="w-5 h-5 bg-[#E31E24] rounded-full flex items-center justify-center shrink-0">
                            <span className="text-white text-[10px] font-bold">✓</span>
                        </div>
                        <p className="text-white text-[14px] md:text-[16px] font-medium opacity-95 text-shadow-sm">
                            Юридические чистые объекты
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-2.5">
                        <div className="w-5 h-5 bg-[#E31E24] rounded-full flex items-center justify-center shrink-0">
                            <span className="text-white text-[10px] font-bold">✓</span>
                        </div>
                        <p className="text-white text-[14px] md:text-[16px] font-medium opacity-95">
                            Вся ответственность на нас по договору
                        </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <div className="w-5 h-5 bg-[#E31E24] rounded-full flex items-center justify-center shrink-0">
                            <span className="text-white text-[10px] font-bold">✓</span>
                        </div>
                        <p className="text-white text-[14px] md:text-[16px] font-medium opacity-95">
                            Поиск, подбор, продажа - все под ключ
                        </p>
                    </div>
                </div>

                {/* Tugmalar qatori */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <button className="bg-[#E31E24] hover:bg-red-700 text-white px-8 py-4 rounded-full text-[15px] font-bold transition-all shadow-lg hover:shadow-red-900/20 active:scale-95">
                        Получить консультацию от риелтора
                    </button>

                    {/* Ijtimoiy tarmoqlar */}
                    <div className="flex items-center bg-[#E31E24] rounded-full px-6 py-3 gap-6 shadow-lg">
                        <a href="#" className="hover:scale-110 transition-transform">
                            <img src={tg} alt="Telegram" className="w-5 h-5" />
                        </a>
                        <div className="w-[1px] h-4 bg-white/30"></div>
                        <a href="#" className="hover:scale-110 transition-transform">
                            <img src={wa} alt="WhatsApp" className="w-5 h-5" />
                        </a>
                        <div className="w-[1px] h-4 bg-white/30"></div>
                        <a href="#" className="hover:scale-110 transition-transform">
                            <img src={ig} alt="Instagram" className="w-5 h-5" />
                        </a>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Banner