import React, { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import $api from "../../../shared/axios.instance.ts";
import { UserType } from "../../types/auth.ts";
import { Color, Pattern, Picture, Data, CustomSock } from "../../types/sock.ts";

export default function ConstructorSocks() {
  const { user } = useOutletContext<UserType>();
  const navigate = useNavigate();

  const [data, setData] = useState<Data | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [quantity, setQuantity] = useState<number>(0);
  const [customSockId, setCustomSockId] = useState<number | null>(null);

  const [sockName, setSockName] = useState<string>("Кастомный носок");
  const [isColor, setIsColor] = useState<number | null>(null);
  const [isPattern, setisPattern] = useState<number | null>(null);
  const [isPicture, setisPicture] = useState<number | null>(null);
  const [price, setPrice] = useState<number>(900);

  useEffect(() => {
    const allData = async (): Promise<void> => {
      try {
        const [colors, patterns, pictures] = await Promise.all([
          $api.get<{ data: Color[] }>("/colors"),
          $api.get<{ data: Pattern[] }>("/pattern"),
          $api.get<{ data: Picture[] }>("/picture"),
        ]);

        setData({
          colors: colors.data.data,
          patterns: patterns.data.data,
          pictures: pictures.data.data,
        });

        setIsColor(colors.data.data[0].id);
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
      alert("Необходимо выберать цвет");
      return null;
    }

    try {
      const payload: CustomSock = {
        name: sockName,
        price: price,
        colorId: isColor,
        patternId: isPattern,
        pictureId: isPicture,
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
    } catch (error) {
      console.error("Ошибка удалени из корзины: ", error);
      if (error.response?.status === 404) {
        navigate("/404", { replace: true });
      }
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

  return <div>ConstructorSocks</div>;
}

