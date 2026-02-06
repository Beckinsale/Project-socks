import { Mail, Phone, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="container px-4 py-8 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-4 md:border-r md:border-gray-100 md:pr-8">
            <div className="space-y-2">
              <p className="text-sm leading-relaxed text-gray-600">
                Создаем уникальные носки, которые отражают ваш характер и стиль.
                От идеи до готового продукта - с заботой о каждой детали.
              </p>
            </div>
            <div className="pt-6">
              <p className="text-sm text-gray-500">
                {'\u00A9'} {new Date().getFullYear()} Socky. Все права защищены.
              </p>
            </div>
          </div>
          <div className="space-y-6 md:border-r md:border-gray-100 md:pr-8">
            <div>
              <h3 className="mb-3 font-semibold text-gray-900">
                Способы оплаты
              </h3>
              <div className="flex flex-col items-start justify-center">
                <div className="flex flex-wrap gap-2 cursor-default">
                  <div className="flex items-center justify-center w-12 h-8 rounded shadow-sm bg-linear-to-br from-blue-900 via-blue-700 to-blue-600">
                    <span className="text-xs font-bold tracking-tight text-white">
                      ВТБ
                    </span>
                  </div>
                  <div
                    title="Привет, коуч!"
                    className="flex items-center justify-center w-12 h-8 rounded shadow-sm bg-linear-to-br from-yellow-500/95 via-amber-500/95 to-orange-500/95 backdrop-blur-sm"
                  >
                    <span className="text-xs font-bold tracking-tight text-white">
                      Т
                    </span>
                  </div>
                  <div className="flex items-center justify-center w-12 h-8 rounded shadow-sm bg-linear-to-br from-teal-500/95 via-emerald-500/95 to-green-500/95 backdrop-blur-sm">
                    <span className="text-white font-bold text-[9px] tracking-tight">
                      МИР
                    </span>
                  </div>
                  <div className="flex items-center justify-center w-12 h-8 rounded shadow-sm bg-linear-to-br from-red-600/95 via-red-500/95 to-pink-500/95 backdrop-blur-sm">
                    <span className="text-xs font-bold text-white">A</span>
                  </div>
                  <div className="flex items-center justify-center w-12 h-8 rounded shadow-sm bg-linear-to-br from-green-600 via-emerald-500 to-teal-400">
                    <span className="text-white font-bold text-[10px]">
                      Сбер
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4 text-sm text-gray-600">
                  <Shield className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>Безопасные платежи через защищенное соединение</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex space-y-6 md:justify-center">
            <div>
              <h3 className="mb-4 font-semibold text-gray-900">Контакты</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div
                    title="WAZZUUUUUP!"
                    className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-full shrink-0"
                  >
                    <Phone className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      8 (800) 123-45-67
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Бесплатно по России
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full shrink-0">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">info@socky.ru</p>
                    <p className="mt-1 text-sm text-gray-500">
                      Ответим в течение дня
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
