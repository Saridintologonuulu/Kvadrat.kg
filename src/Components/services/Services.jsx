import { Link } from 'react-router-dom';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import img1 from '../../Pages/img/Frame 38.svg'; 
import img2 from '../../Pages/img/Frame 44.svg'; 
import img3 from '../../Pages/img/Frame 39.svg'; 
import img4 from '../../Pages/img/Frame 39.svg'; 
import img5 from '../../Pages/img/Frame 45.svg'; 

function Services() {
    const services = [
        { id: 1, name: "Продать недвижимость", img: img1, link: "/prodat" },
        { id: 2, name: "Срочный выкуп недвижимости", img: img2, link: "/vykup" },
        { id: 3, name: "Инвестиции в недвижимость", img: img3, link: "/invest" },
        { id: 4, name: "Подобрать недвижимость", img: img4, link: "/podbor" },
        { id: 5, name: "Юридическое сопровождение", img: img5, link: "/law" },
    ];

  return (
    <div>
        {/* НАШИ УСЛУГИ */}
            <div className="max-w-7xl mx-auto px-4 py-20 relative">
                <h2 className="text-white text-center text-2xl md:text-3xl font-bold uppercase mb-16 tracking-widest">
                    Наши услуги
                </h2>

                {/* 2. Swiper konteyneri ham ekrandan chiqib ketmasligi kerak */}
                <div className="relative w-full">
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={20}
                        slidesPerView={1.3}
                        centeredSlides={true}
                        loop={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            640: { slidesPerView: 2, centeredSlides: false },
                            1024: { slidesPerView: 5, centeredSlides: false, autoplay: false }
                        }}
                        /* 3. overflow-visible faqat Swiper ichida tugmalar ko'rinishi uchun kerak */
                        className="!overflow-visible" 
                    >
                        {services.map((item) => (
                            <SwiperSlide key={item.id} className="pt-10 pb-12">
                                {/* Oq blok */}
                                <div className="bg-white rounded-lg relative flex flex-col items-center justify-center text-center px-4 h-[160px] w-full shadow-lg">
                                    
                                    {/* Ikonka */}
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 pointer-events-none">
                                        <img 
                                            src={item.img} 
                                            alt="icon" 
                                            className="w-full h-full object-contain" 
                                        />
                                    </div>

                                    {/* Matn */}
                                    <h3 className="text-[#1A1A1A] font-bold text-[16px] md:text-[18px] leading-tight mt-4">
                                        {item.name}
                                    </h3>

                                    {/* Tugma - Yarmi blokdan tashqarida */}
                                    <Link 
                                        to={item.link}
                                        className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-[#2D2D2D] text-white text-[12px] font-medium py-3 px-6 rounded-full whitespace-nowrap hover:bg-black transition-all shadow-md active:scale-95 z-10"
                                    >
                                        Получить услугу
                                    </Link>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
    </div>
  )
}

export default Services
