import Image from "next/image"
import Link from "next/link"

export default function HotelsPage() {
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
              <Link href="/bbq" className="text-gray-700 hover:text-[#00a99d] transition-smooth">
                BBQ площадки
              </Link>
            </li>
            <li>
              <Link href="/hotels" className="text-[#00a99d] font-semibold">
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
          src="/placeholder.svg?height=500&width=1920"
          alt="Отели в Евразии"
          fill
          className="object-cover opacity-70"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Проживание в ЦАО "Евразия"</h1>
            <p className="text-xl md:text-2xl text-pretty max-w-2xl mx-auto">
              Комфортабельные номера с прекрасным видом на горы
            </p>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8 text-gray-900">Наши отели</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Мы предлагаем комфортабельные номера различных категорий для вашего удобства. Все номера оборудованы
              современной мебелью, санузлом, телевизором и Wi-Fi.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Из окон открывается прекрасный вид на горы и окружающую природу. Идеальное место для семейного отдыха и
              романтических выходных.
            </p>
          </div>
        </div>
      </section>

      {/* Room Types */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Типы номеров</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Standard Room */}
            <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-smooth">
              <div className="relative h-64">
                <Image
                  src="/placeholder.svg?height=256&width=400"
                  alt="Стандартный номер"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Стандарт</h3>
                <p className="text-gray-600 mb-4">Уютный номер с двуспальной кроватью, санузлом и всеми удобствами.</p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-[#00a99d]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    2 человека
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-[#00a99d]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Wi-Fi, ТВ
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-[#00a99d]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Санузел
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-3xl font-bold text-[#0093dd]">3000₽</span>
                    <span className="text-gray-600">/ночь</span>
                  </div>
                  <button className="bg-[#0093dd] hover:bg-[#0080c0] text-white font-semibold px-4 py-2 rounded-lg transition-smooth">
                    Забронировать
                  </button>
                </div>
              </div>
            </article>

            {/* Comfort Room */}
            <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-smooth border-2 border-[#0093dd]">
              <div className="relative">
                <div className="absolute top-4 right-4 bg-[#0093dd] text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                  Популярно
                </div>
                <div className="relative h-64">
                  <Image
                    src="/placeholder.svg?height=256&width=400"
                    alt="Комфорт номер"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Комфорт</h3>
                <p className="text-gray-600 mb-4">Просторный номер с улучшенной мебелью и видом на горы.</p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-[#00a99d]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    2-3 человека
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-[#00a99d]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Wi-Fi, Smart TV
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-[#00a99d]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Санузел, мини-бар
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-[#00a99d]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Вид на горы
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-3xl font-bold text-[#0093dd]">5000₽</span>
                    <span className="text-gray-600">/ночь</span>
                  </div>
                  <button className="bg-[#0093dd] hover:bg-[#0080c0] text-white font-semibold px-4 py-2 rounded-lg transition-smooth">
                    Забронировать
                  </button>
                </div>
              </div>
            </article>

            {/* Suite */}
            <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-smooth">
              <div className="relative h-64">
                <Image src="/placeholder.svg?height=256&width=400" alt="Люкс номер" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Люкс</h3>
                <p className="text-gray-600 mb-4">Роскошный номер с отдельной гостиной и панорамным видом.</p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-[#00a99d]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    4 человека
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-[#00a99d]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Wi-Fi, Smart TV
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-[#00a99d]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Джакузи, мини-бар
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-[#00a99d]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Панорамный вид
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-[#00a99d]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Гостиная
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-3xl font-bold text-[#0093dd]">8000₽</span>
                    <span className="text-gray-600">/ночь</span>
                  </div>
                  <button className="bg-[#0093dd] hover:bg-[#0080c0] text-white font-semibold px-4 py-2 rounded-lg transition-smooth">
                    Забронировать
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Удобства</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0093dd] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Wi-Fi</h3>
              <p className="text-gray-600 text-sm">Бесплатный высокоскоростной интернет</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#0093dd] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Уборка</h3>
              <p className="text-gray-600 text-sm">Ежедневная уборка номеров</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#0093dd] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Завтрак</h3>
              <p className="text-gray-600 text-sm">Завтрак включен в стоимость</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#0093dd] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Безопасность</h3>
              <p className="text-gray-600 text-sm">Охрана и видеонаблюдение 24/7</p>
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
