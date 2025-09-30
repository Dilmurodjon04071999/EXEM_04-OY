import Image from "next/image"
import Link from "next/link"

export default function BBQPage() {
  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#00a99d] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">Е</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Евразия</span>
          </Link>

          <ul className="hidden md:flex items-center gap-8">
            <li>
              <Link href="/" className="text-gray-700 hover:text-[#00a99d] transition-smooth">
                Главная
              </Link>
            </li>
            <li>
              <Link href="/tubing" className="text-gray-700 hover:text-[#00a99d] transition-smooth">
                Тюбинг
              </Link>
            </li>
            <li>
              <Link href="/bbq" className="text-[#00a99d] font-semibold">
                BBQ площадки
              </Link>
            </li>
            <li>
              <Link href="/hotels" className="text-gray-700 hover:text-[#00a99d] transition-smooth">
                Отели
              </Link>
            </li>
            <li>
              <Link href="/#contacts" className="text-gray-700 hover:text-[#00a99d] transition-smooth">
                Контакты
              </Link>
            </li>
          </ul>

          <button className="md:hidden p-2" aria-label="Открыть меню">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative h-[500px] bg-gray-900">
        <Image
          src="/bbq-grill-outdoor-food-party.jpg"
          alt="BBQ площадки в Евразии"
          fill
          className="object-cover opacity-70"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">BBQ площадки</h1>
            <p className="text-xl md:text-2xl text-pretty max-w-2xl mx-auto">
              Оборудованные площадки для барбекю с беседками и всем необходимым
            </p>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-gray-900 text-center">Наши BBQ площадки</h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p className="mb-6 text-lg leading-relaxed">
                Проведите незабываемое время на свежем воздухе с семьей и друзьями! Наши BBQ площадки оборудованы всем
                необходимым для комфортного отдыха: мангалами, беседками, столами и скамейками.
              </p>
              <p className="mb-6 text-lg leading-relaxed">
                Мы предоставляем дрова, уголь и все необходимые принадлежности для приготовления барбекю. Вам остается
                только принести продукты и наслаждаться отдыхом!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Наша площадка</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="relative h-80 rounded-xl overflow-hidden group cursor-pointer">
              <Image
                src="/bbq-grill-meat-cooking.jpg"
                alt="BBQ гриль"
                fill
                className="object-cover group-hover:scale-110 transition-smooth"
              />
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden group cursor-pointer">
              <Image
                src="/outdoor-pavilion-gazebo-bbq.jpg"
                alt="Беседка"
                fill
                className="object-cover group-hover:scale-110 transition-smooth"
              />
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden group cursor-pointer">
              <Image
                src="/grilled-food-vegetables-meat.jpg"
                alt="Приготовленная еда"
                fill
                className="object-cover group-hover:scale-110 transition-smooth"
              />
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden group cursor-pointer">
              <Image
                src="/bbq-party-friends-outdoor.jpg"
                alt="Вечеринка"
                fill
                className="object-cover group-hover:scale-110 transition-smooth"
              />
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden group cursor-pointer">
              <Image
                src="/fire-flames-grill-cooking.jpg"
                alt="Огонь на гриле"
                fill
                className="object-cover group-hover:scale-110 transition-smooth"
              />
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden group cursor-pointer">
              <Image
                src="/outdoor-seating-area-nature.jpg"
                alt="Зона отдыха"
                fill
                className="object-cover group-hover:scale-110 transition-smooth"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">Стоимость аренды мангальной зоны</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Выберите подходящий вариант</p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* 3 Hours */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-smooth border border-gray-200">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">3 часа</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-[#0093dd]">1500₽</span>
                <span className="text-gray-600">/3 часа</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#00a99d] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Беседка</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#00a99d] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Мангал</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#00a99d] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Дрова</span>
                </li>
              </ul>
              <button className="w-full bg-[#0093dd] hover:bg-[#0080c0] text-white font-semibold py-3 rounded-lg transition-smooth">
                Забронировать
              </button>
            </div>

            {/* 5 Hours - Popular */}
            <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-[#0093dd] hover:shadow-2xl transition-smooth relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#0093dd] text-white px-4 py-1 rounded-full text-sm font-semibold">
                Популярно
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">5 часов</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-[#0093dd]">2500₽</span>
                <span className="text-gray-600">/5 часов</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#00a99d] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Беседка</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#00a99d] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Мангал</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#00a99d] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Дрова + уголь</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#00a99d] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Посуда</span>
                </li>
              </ul>
              <button className="w-full bg-[#0093dd] hover:bg-[#0080c0] text-white font-semibold py-3 rounded-lg transition-smooth">
                Забронировать
              </button>
            </div>

            {/* Full Day */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-smooth border border-gray-200">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Весь день</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-[#0093dd]">4000₽</span>
                <span className="text-gray-600">/день</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#00a99d] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Беседка</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#00a99d] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Мангал</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#00a99d] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Дрова + уголь</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#00a99d] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Посуда + приборы</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-[#00a99d] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">Музыка</span>
                </li>
              </ul>
              <button className="w-full bg-[#0093dd] hover:bg-[#0080c0] text-white font-semibold py-3 rounded-lg transition-smooth">
                Забронировать
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-[#00a99d] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">Е</span>
                </div>
                <span className="text-xl font-bold">Евразия</span>
              </div>
              <p className="text-gray-400 text-sm">Центр активного отдыха для всей семьи</p>
            </div>

            <div>
              <h3 className="font-bold mb-4">Навигация</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-gray-400 hover:text-white transition-smooth">
                    Главная
                  </Link>
                </li>
                <li>
                  <Link href="/tubing" className="text-gray-400 hover:text-white transition-smooth">
                    Тюбинг
                  </Link>
                </li>
                <li>
                  <Link href="/bbq" className="text-gray-400 hover:text-white transition-smooth">
                    BBQ площадки
                  </Link>
                </li>
                <li>
                  <Link href="/hotels" className="text-gray-400 hover:text-white transition-smooth">
                    Отели
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Контакты</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Телефон: +7 (XXX) XXX-XX-XX</li>
                <li>Email: info@eurasia.ru</li>
                <li>Адрес: г. Москва</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Мы в соцсетях</h3>
              <div className="flex gap-4">
                <a
                  href="#vk"
                  className="w-10 h-10 bg-[#0093dd] rounded-full flex items-center justify-center hover:bg-[#0080c0] transition-smooth"
                  aria-label="ВКонтакте"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2z" />
                  </svg>
                </a>
                <a
                  href="#telegram"
                  className="w-10 h-10 bg-[#0093dd] rounded-full flex items-center justify-center hover:bg-[#0080c0] transition-smooth"
                  aria-label="Telegram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                  </svg>
                </a>
                <a
                  href="#instagram"
                  className="w-10 h-10 bg-[#0093dd] rounded-full flex items-center justify-center hover:bg-[#0080c0] transition-smooth"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Евразия. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
