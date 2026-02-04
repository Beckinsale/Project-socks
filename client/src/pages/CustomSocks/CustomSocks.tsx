import React, { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import $api from "../../../shared/axios.instance.ts";
import { UserType } from "../../types/auth.ts";
import { Color, Pattern, Picture, Data, CustomSock } from "../../types/sock.ts";
import Sock from "../../components/customSock/Sock.tsx";
import ColorFilter from "../../components/filters/ColorFilter.tsx";
import PatternFilter from "../../components/filters/PatternFilter.tsx";
import PictureFilter from "../../components/filters/PictureFilter.tsx";

export default function ConstructorSocks() {
  const { user } = useOutletContext<UserType>();
  const navigate = useNavigate();

  const [data, setData] = useState<Data | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [customSockId, setCustomSockId] = useState<number | null>(null);

  const [sockName, setSockName] = useState<string>("Кастомный носок");
  const [price, setPrice] = useState<number>(900);
  const [quantity, setQuantity] = useState<number>(0);

  const [isColor, setIsColor] = useState<Color | null>(null);
  const [isPattern, setisPattern] = useState<Pattern | null>(null);
  const [isPicture, setisPicture] = useState<Picture | null>(null);

  useEffect(() => {
    const allData = async (): Promise<void> => {
      try {
        const response = await $api.get<{
          data: Data;
        }>("/resurs");

        setData({
          colors: response.data.data.colors,
          patterns: response.data.data.patterns,
          pictures: response.data.data.pictures,
        });
        if (response.data.data.colors.length > 0)
          setIsColor(response.data.data.colors[0]);
      } catch (error: any) {
        console.error("Ошибка загрузки данных: ", error);
        if (error.response?.status === 404) {
          navigate("/404", { replace: true });
        }
      } finally {
        setIsLoading(false);
      }
    };

    allData();
  }, [navigate]);

  const createCustomSock = async (): Promise<number | null> => {
    if (!isColor) {
      alert("Необходимо выбрать цвет");
      return null;
    }

    try {
      const payload: CustomSock = {
        name: sockName,
        price: price,
        colorId: isColor.id,
        patternId: isPattern?.id || null,
        pictureId: isPicture?.id || null,
        quantity: 1,
      };

      const response = await $api.post("/customSocks", payload);

      if (response.status === 201 || response.status === 200) {
        const newSockId = response.data.data.id;
        setCustomSockId(newSockId);
        return newSockId;
      }
    } catch (error: any) {
      console.error("Ошибка создания носков: ", error);
      if (error.response?.status === 404) {
        navigate("/404", { replace: true });
      }
    }
    return null;
  };

  const addToFavorites = async (): Promise<void> => {
    setIsLoading(true);
    try {
      let sockId = customSockId;

      if (!sockId) {
        sockId = await createCustomSock();
        if (!sockId) {
          setIsLoading(false);
          return;
        }
      }

      const response = await $api.post("/favorites/items", {
        customSocksId: sockId,
      });

      if (response.status === 201 || response.status === 204) {
        setIsFavorite(true);
      }
    } catch (error: any) {
      console.error("Ошибка добавления в избранное: ", error);
      if (error.response?.status === 404) {
        navigate("/404", { replace: true });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = async (): Promise<void> => {
    setIsLoading(true);
    try {
      let sockId = customSockId;

      if (!sockId) {
        sockId = await createCustomSock();
        if (!sockId) {
          setIsLoading(false);
          return;
        }
      }

      const response = await $api.post("/orders", {
        customSocksId: sockId,
        totalPrice: price,
        status: "pending",
      });

      if (response.status === 201 || response.status === 200) {
        setQuantity(quantity + 1);
      }
    } catch (error: any) {
      console.error("Ошибка добавления в корзину: ", error);
      if (error.response?.status === 404) {
        navigate("/404", { replace: true });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const delToCart = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const sockId = customSockId;

      if (!quantity || !sockId) {
        return setIsLoading(false);
      }

      const response = await $api.delete(`/cart/iteam/${sockId}`);
      if (response.status === 204 || response.status === 200) {
        setQuantity(quantity - 1);
      }
    } catch (error: any) {
      console.error("Ошибка удаления из корзины: ", error);
      if (error.response?.status === 404) {
        navigate("/404", { replace: true });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const increaseQuantity = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await $api.post("/cart/action", {
        action: "increase",
      });

      setQuantity(quantity + 1);
    } catch (error) {
      console.error("Ошибка:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const decreaseQuantity = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await $api.post("/cart/action", {
        action: "decrease",
      });

      if (quantity > 0) {
        setQuantity(quantity - 1);
      }
    } catch (error) {
      console.error("Ошибка:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let calculatedPrice = 900;
    if (isPattern) calculatedPrice += 100;
    if (isPicture) calculatedPrice += 175;
    setPrice(calculatedPrice);
  }, [isPattern, isPicture]);

  if (isLoading || !data) {
    return <div>Загрузка...</div>;
  }

  return (
    <div>
      <h1>Конструктор носков</h1>

      <div>
        <div>
          <div>
            <Sock
              color={isColor?.code || "#3357FF"}
              pattern={isPattern?.filename || null}
              image={isPicture?.filename || null}
            />
          </div>

          <div>
            <div>{price} р</div>

            <div>
              <button onClick={addToCart} disabled={isLoading}>
                В корзину
              </button>

              <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                <button
                  onClick={decreaseQuantity}
                  disabled={isLoading || quantity === 0}
                >
                  -
                </button>
                <span>Количество: {quantity}</span>
                <button onClick={increaseQuantity} disabled={isLoading}>
                  +
                </button>
              </div>

              <button
                onClick={addToFavorites}
                disabled={isLoading || isFavorite}
              >
                {isFavorite ? "В избранном" : "В избранное"}
              </button>
            </div>
          </div>
        </div>

        <div>
          <ColorFilter
            isColor={isColor}
            setIsColor={setIsColor}
            colors={data.colors}
          />

          <PatternFilter
            isPattern={isPattern}
            setisPattern={setisPattern}
            patterns={data.patterns}
          />

          <PictureFilter
            isPicture={isPicture}
            setisPicture={setisPicture}
            pictures={data.pictures}
          />
        </div>
      </div>
    </div>
  );
}
