import { Mail, Phone, Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4 md:border-r md:border-gray-100 md:pr-8">
            <div className="space-y-2">
              <p className="text-gray-600 text-sm leading-relaxed">
                Создаем уникальные носки, которые отражают ваш характер и стиль.
                От идеи до готового продукта - с заботой о каждой детали.
              </p>
            </div>
            <div className="pt-6">
              <p className="text-sm text-gray-500">
                {"\u00A9"} {new Date().getFullYear()} Socky. Все права защищены.
              </p>
            </div>
          </div>

          <div className="space-y-6 md:border-r md:border-gray-100 md:pr-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">
                Способы оплаты
              </h3>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                <div className="w-full aspect-[3/2] bg-gradient-to-br from-blue-900 via-blue-700 to-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-white font-bold text-xs tracking-tight">
                    ВТБ
                  </span>
                </div>

                <div className="w-full aspect-[3/2] bg-gradient-to-br from-yellow-500/95 via-amber-500/95 to-orange-500/95 rounded-lg flex items-center justify-center shadow-sm backdrop-blur-sm">
                  <span className="text-white font-bold text-xs tracking-tight">
                    Т
                  </span>
                </div>

                <div className="w-full aspect-[3/2] bg-gradient-to-br from-teal-500/95 via-emerald-500/95 to-green-500/95 rounded-lg flex items-center justify-center shadow-sm backdrop-blur-sm">
                  <span className="text-white font-bold text-[9px] tracking-tight">
                    МИР
                  </span>
                </div>

                <div className="w-full aspect-[3/2] bg-gradient-to-br from-red-600/95 via-red-500/95 to-pink-500/95 rounded-lg flex items-center justify-center shadow-sm backdrop-blur-sm">
                  <span className="text-white font-bold text-xs">A</span>
                </div>

                <div className="w-full aspect-[3/2] bg-gradient-to-br from-green-600 via-emerald-500 to-teal-400 rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-white font-bold text-[10px]">Sber</span>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 text-sm text-gray-600">
                <Shield className="w-4 h-4 text-purple-600 flex-shrink-0" />
                <span>Безопасные платежи через защищенное соединение</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Контакты</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      8 (800) 123-45-67
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Бесплатно по России
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">info@socky.ru</p>
                    <p className="text-sm text-gray-500 mt-1">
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
