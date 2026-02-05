import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Heart, Trash2 } from "lucide-react";
import { toast } from "sonner";
import $api from "../../../shared/axios.instance.ts";
import { UserType } from "../../types/auth.ts";
import Sock from "../../components/customSock/Sock.tsx";
import { FavoriteItem } from "../../types/sock.ts";
import AddToCartButton from "@/components/Buttons/AddToCartButton.tsx";

export default function Favorites() {
  const { user } = useOutletContext<{ user: UserType | null }>();
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    if (!user) return;

    try {
      const response = await $api.get("/favorites");
      setFavorites(response.data.data);
    } catch (error) {
      console.error("Ошибка загрузки избранного:", error);
      toast.error("Не удалось загрузить избранное");
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromFavorites = async (customSockId: number) => {
    try {
      await $api.delete(`/favorites/${customSockId}`);
      setFavorites(
        favorites.filter((fav) => fav.customSockId !== customSockId),
      );
      toast.success("Удалено из избранного");
    } catch (error) {
      console.error("Ошибка удаления:", error);
      toast.error("Ошибка при удалении");
    }
  };

  if (!user) {
    return (
      <div className="p-10 text-center">
        <h2 className="mb-4 text-2xl font-bold">Необходима авторизация</h2>
        <p className="text-gray-600">
          Войдите в систему чтобы просмотреть избранное
        </p>
      </div>
    );
  }

  if (isLoading) {
    return <div className="p-10 text-center">Загрузка избранного...</div>;
  }

  if (favorites.length === 0) {
    return (
      <div className="p-10 text-center">
        <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <h2 className="mb-2 text-2xl font-bold">Избранное пусто</h2>
        <p className="text-gray-600">
          Добавляйте понравившиеся носки в избранное
        </p>
      </div>
    );
  }

  return (
    <div className="py-10 mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Мои избранные носки
        </h1>
        <p className="mt-2 text-slate-500">{favorites.length} товаров</p>
      </div>

      <div className="grid grid-cols-1 gap-18 md:grid-cols-2 lg:grid-cols-4">
        {favorites.map((favorite) => (
          <div
            key={favorite.id}
            className="flex flex-col overflow-hidden transition-shadow bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md"
          >
            <div className="relative flex items-center justify-center h-64 p-6 bg-gray-50">
              <div className="w-48 h-48">
                <Sock
                  color={favorite.customSock.color.code}
                  pattern={favorite.customSock.pattern?.filename || null}
                  image={favorite.customSock.picture?.filename || null}
                />
              </div>
            </div>

            <div className="flex flex-col p-6 grow">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-800 line-clamp-2">
                  {favorite.customSock.name}
                </h3>
                <button
                  onClick={() => removeFromFavorites(favorite.customSockId)}
                  className="ml-2 text-gray-400 transition-colors shrink-0 hover:text-red-500"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4 space-y-2 grow">
                <div className="flex items-center gap-2">
                  <div
                    className="w-5 h-5 border rounded-full shrink-0"
                    style={{ backgroundColor: favorite.customSock.color.code }}
                  />
                  <span className="text-sm text-gray-600">
                    {favorite.customSock.color.name}
                  </span>
                </div>

                {favorite.customSock.pattern && (
                  <div className="text-sm text-gray-600">
                    Узор: {favorite.customSock.pattern.name}
                  </div>
                )}

                {favorite.customSock.picture && (
                  <div className="text-sm text-gray-600">
                    Картинка:{" "}
                    {favorite.customSock.picture.name === "Нет"
                      ? "Нет"
                      : favorite.customSock.picture.name}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 mt-auto border-t">
                <div className="text-xl font-bold text-slate-900">
                  {parseFloat(favorite.customSock.price).toFixed(0)} ₽
                </div>
                <div className="w-32">
                  <AddToCartButton
                    sockId={favorite.customSockId}
                    name={favorite.customSock.name}
                    price={parseFloat(favorite.customSock.price)}
                    colorId={favorite.customSock.colorId}
                    patternId={favorite.customSock.patternId}
                    pictureId={favorite.customSock.pictureId}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
