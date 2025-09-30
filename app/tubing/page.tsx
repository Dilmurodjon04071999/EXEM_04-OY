import Image from "next/image"
import Link from "next/link"

export default function TubingPage() {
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
              <Link href="/tubing" className="text-[#00a99d] font-semibold">
                Тюбинг
              </Link>
            </li>
            <li>
              <Link href="/bbq" className="text-gray-700 hover:text-[#00a99d] transition-smooth">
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
          src="/snow-tubing-winter-fun-people.jpg"
          alt="Тюбинг в Евразии"
          fill
          className="object-cover opacity-70"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Центр активного отдыха "Евразия"</h1>
            <p className="text-xl md:text-2xl text-pretty max-w-2xl mx-auto">
              Тюбинг - захватывающее зимнее развлечение для всей семьи
            </p>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-gray-900 text-center">О тюбинге</h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p className="mb-6 text-lg leading-relaxed">
                Тюбинг — это современный и безопасный вид зимнего отдыха, который подходит как взрослым, так и детям.
                Наш центр оборудован специальными трассами различной сложности, что позволяет каждому выбрать подходящий
                уровень.
              </p>
              <p className="mb-6 text-lg leading-relaxed">
                Мы предоставляем качественные тюбинги и все необходимое оборудование. Наши инструкторы проведут
                инструктаж по безопасности и помогут освоиться на трассе.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">Трасса "Тюбинг" открыта</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Стоимость проката</p>

          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-[#0093dd] text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Услуга</th>
                  <th className="px-6 py-4 text-left font-semibold">Будни</th>
                  <th className="px-6 py-4 text-left font-semibold">Выходные</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50 transition-smooth">
                  <td className="px-6 py-4 text-gray-900">1 час</td>
                  <td className="px-6 py-4 text-gray-700">400₽</td>
                  <td className="px-6 py-4 text-gray-700">500₽</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-smooth">
                  <td className="px-6 py-4 text-gray-900">2 часа</td>
                  <td className="px-6 py-4 text-gray-700">700₽</td>
                  <td className="px-6 py-4 text-gray-700">900₽</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-smooth">
                  <td className="px-6 py-4 text-gray-900">3 часа</td>
                  <td className="px-6 py-4 text-gray-700">1000₽</td>
                  <td className="px-6 py-4 text-gray-700">1200₽</td>
                </tr>
                <tr className="hover:bg-gray-50 transition-smooth">
                  <td className="px-6 py-4 text-gray-900 font-semibold">Весь день</td>
                  <td className="px-6 py-4 text-[#0093dd] font-semibold">1500₽</td>
                  <td className="px-6 py-4 text-[#0093dd] font-semibold">2000₽</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="text-center mt-8">
            <button className="bg-[#0093dd] hover:bg-[#0080c0] text-white font-semibold px-8 py-4 rounded-lg transition-smooth">
              Забронировать сейчас
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Фотогалерея</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="relative h-64 rounded-xl overflow-hidden group cursor-pointer">
                <Image
                  src={`/snow-tubing-action-.jpg?height=256&width=400&query=snow+tubing+action+${item}`}
                  alt={`Тюбинг фото ${item}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-smooth"
                />
              </div>
            ))}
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
