import { useState } from "react";
import $api from "../../../shared/axios.instance";
import { AddToCartButtonProps } from "../../types/sock";
import { useNavigate } from "react-router-dom";

export default function AddToCartButton({
  sockId,
  initialQuantity = 0,
  onQuantityChange,
  price,
  onCreateSock,
}: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState<number>(initialQuantity);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const addToCart = async (): Promise<void> => {
    setIsLoading(true);
    try {
      let currentSockId = sockId;

      if (!currentSockId && onCreateSock) {
        currentSockId = await onCreateSock();
        if (!currentSockId) {
          setIsLoading(false);
          return;
        }
      }

      const response = await $api.post("/orders", {
        customSocksId: currentSockId,
        totalPrice: price,
        status: "pending",
      });

      if (response.status === 201 || response.status === 200) {
        const newQuantity = quantity + 1;
        setQuantity(newQuantity);
        onQuantityChange?.(newQuantity);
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

  return (
    <div>
      {quantity === 0 ? (
        <button onClick={addToCart} disabled={isLoading || !sockId}>
          В корзину
        </button>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button onClick={decreaseQuantity} disabled={isLoading}>
            -
          </button>
          <span>{quantity}</span>
          <button onClick={increaseQuantity} disabled={isLoading}>
            +
          </button>
        </div>
      )}
    </div>
  );
}
