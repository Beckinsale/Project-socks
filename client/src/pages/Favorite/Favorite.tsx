import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Heart, Trash2, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import $api from "../../../shared/axios.instance.ts";
import { UserType } from "../../types/auth.ts";
import { Button } from "@/components/ui/button";
import Sock from "../../components/customSock/Sock.tsx";
import { FavoriteItem } from "../../types/sock.ts";

export default function Favorites() {
  const { user } = useOutletContext<UserType | null>();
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

  const addToCartFromFavorites = async (favorite: FavoriteItem) => {
    try {
      await $api.post("/orders/cart", {
        name: favorite.customSock.name,
        price: parseFloat(favorite.customSock.price),
        colorId: favorite.customSock.colorId,
        patternId: favorite.customSock.patternId || null,
        pictureId: favorite.customSock.pictureId || null,
        quantity: 1,
      });
      toast.success("Добавлено в корзину");
    } catch (error: any) {
      console.error("Ошибка добавления в корзину:", error);

      if (error.response?.data?.error) {
        toast.error(error.response.data.error);
      } else {
        toast.error("Ошибка при добавлении в корзину");
      }
    }
  };

  if (!user) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Необходима авторизация</h2>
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
        <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Избранное пусто</h2>
        <p className="text-gray-600">
          Добавляйте понравившиеся носки в избранное
        </p>
      </div>
    );
  }

  return (
    <div className="px-4 py-10 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Мои избранные носки
        </h1>
        <p className="text-slate-500 mt-2">{favorites.length} товаров</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((favorite) => (
          <div
            key={favorite.id}
            className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col"
          >
            <div className="relative bg-gray-50 flex items-center justify-center p-6 h-64">
              <div className="w-48 h-48">
                <Sock
                  color={favorite.customSock.color.code}
                  pattern={favorite.customSock.pattern?.filename || null}
                  image={favorite.customSock.picture?.filename || null}
                />
              </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-slate-800 line-clamp-2">
                  {favorite.customSock.name}
                </h3>
                <button
                  onClick={() => removeFromFavorites(favorite.customSockId)}
                  className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0 ml-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4 space-y-2 flex-grow">
                <div className="flex items-center gap-2">
                  <div
                    className="w-5 h-5 rounded-full border flex-shrink-0"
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

              <div className="flex items-center justify-between pt-4 border-t mt-auto">
                <div className="text-xl font-bold text-slate-900">
                  {parseFloat(favorite.customSock.price).toFixed(0)} ₽
                </div>
                <Button
                  onClick={() => addToCartFromFavorites(favorite)}
                  className="bg-indigo-600 hover:bg-indigo-700"
                  size="sm"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />В корзину
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
