import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import socksVideo from "../../assets/video.mp4";

export default function Main() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const muted = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "60px",
          marginBottom: "350px",
        }}
      >
        <div style={{ flex: 1 }}>
          <h1
            style={{
              fontSize: "45px",
              fontWeight: "700",
              marginBottom: "20px",
              color: "#6366f1",
            }}
          >
            Создай свой стиль
          </h1>
          <p
            style={{ fontSize: "14px", color: "#6b7280", marginBottom: "30px" }}
          >
            Уникальный конструктор носков от фабрики Соукэ. Выбирай цвет, узор
            и картинку. Будь ярким, будь собой!
          </p>
          <div style={{ display: "flex", gap: "16px" }}>
            <button
              style={{
                background: "#6366f1",
                color: "white",
                border: "2px solid #6366f1",
                padding: "14px 32px",
                fontSize: "16px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Создать носки
            </button>
            <button
              style={{
                background: "transparent",
                color: "#6366f1",
                border: "2px solid #6366f1",
                padding: "14px 32px",
                fontSize: "16px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Войти
            </button>
          </div>
        </div>

        <div style={{ flex: 1, position: "relative" }}>
          <video
            ref={videoRef}
            src={socksVideo}
            autoPlay
            muted
            loop
            style={{ width: "100%", borderRadius: "15px" }}
          />
          <button
            onClick={muted}
            style={{
              position: "absolute",
              bottom: "15px",
              right: "10px",
              border: "none",

              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            {isMuted ? "Включить звук" : "Выключить звук"}
          </button>
        </div>
      </div>

      <div style={{ textAlign: "center", background: "#36373aff",  borderRadius: "30px",  }}>
        <p
          style={{
            color: "#6366f1",
            fontSize: "14px",
            fontWeight: "600",
          }}
        >
          ПОЧЕМУ МЫ?
        </p>
        <h2
          style={{ fontSize: "32px", fontWeight: "700", marginBottom: "1px" }}
        >
          Качество в каждой нитке
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
          }}
        >
          <div >
            <h5
              style={{
                fontSize: "20px",
                fontWeight: "600",
                marginBottom: "12px",
              }}
            >
              Уникальный дизайн
            </h5>
            <p style={{ fontSize: "12px", color: "#6b7280" }}>
              Миллионы комбинаций цветов и узоров. Твои носки будут
              единственными в своем роде.
            </p>
          </div>

          <div >
            <h5
              style={{
                fontSize: "20px",
                fontWeight: "600",
                marginBottom: "12px",
              }}
            >
              Быстрая доставка
            </h5>
            <p style={{ fontSize: "12px", color: "#6b7280" }}>
              Отправляем заказы на следующий день после изготовления. Доставка
              по всей стране.
            </p>
          </div>

          <div >
            <h5
              style={{
                fontSize: "20px",
                fontWeight: "600",
                marginBottom: "12px",
              }}
            >
              Гарантия качества
            </h5>
            <p style={{ fontSize: "12px", color: "#6b7280" }}>
              Используем только лучший хлопок и современные технологии печати.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
