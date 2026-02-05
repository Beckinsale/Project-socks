import { useRef, useState } from "react";
import {
  Volume2,
  VolumeX,
  Sparkles,
  Truck,
  Shield,
  ArrowRight,
} from "lucide-react";
import socksVideo from "../../assets/video.mp4";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Main() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const features = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Уникальный дизайн",
      description:
        "Миллионы комбинаций цветов и узоров. Твои носки будут единственными в своем роде.",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Быстрая доставка",
      description:
        "Отправляем заказы на следующий день после изготовления. Доставка по всей стране.",
      color: "text-cyan-500",
      bgColor: "bg-cyan-50",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Гарантия качества",
      description:
        "Используем только лучший хлопок и современные технологии печати.",
      color: "text-emerald-500",
      bgColor: "bg-emerald-50",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-10">
        <div className="flex-1 space-y-8">
          <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200">
            Новинка 2026
          </Badge>

          <h1 className="text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-indigo-600 to-purple-400 bg-clip-text text-transparent">
              Создай свой стиль
            </span>
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl">
            Уникальный конструктор носков от фабрики Соукэ. Выбирай цвет, узор и
            картинку. Будь ярким, будь собой! Создай носки, которые расскажут
            твою историю.
          </p>
        </div>

        <div className="flex-1 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <video
              ref={videoRef}
              src={socksVideo}
              autoPlay
              muted
              loop
              className="w-full h-auto rounded-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
          </div>

          <Button
            onClick={toggleMute}
            variant="secondary"
            size="icon"
            className="absolute bottom-4 right-4 rounded-full shadow-lg"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>

      <div className="text-center mb-7">
        <Badge variant="outline" className="mb-4">
          ПОЧЕМУ МЫ?
        </Badge>

        <h3 className="text-4xl  mb-10">
          Качество в {""}
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            каждой нитке
          </span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-shadow"
            >
              <CardHeader className="pb-4">
                <div
                  className={`${feature.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4`}
                >
                  <div className={feature.color}>{feature.icon}</div>
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
