import { useEffect, useState } from "react";
import $api from "../../../shared/axios.instance";
import { Link, useOutletContext } from "react-router-dom";
import Sock from "@/components/customSock/Sock";
import { toast } from "sonner";

export default function Cart() {
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [sumCart, setSumCart] = useState(0);
  const { user } = useOutletContext();
  
  useEffect(() => {
    $api("/orders/cart")
      .then((response) => {
        if (response && response.status === 200) {
          const allSocks = response.data.data
            .map((order) =>
              (order.customSocks || []).map((sock) => sock.CustomSocks || sock),
            )
            .flat();
          setProducts(allSocks);
        }
      })
      .catch((err) => console.error("Ошибка: ", err))
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    const sum = products.reduce(
      (acc, sock) => acc + (sock?.price || 0) * (sock?.quantity || 0),
      0,
    );
    setSumCart(sum);
  }, [products]);

  const removeToCart = async (id) => {
    try {
      const response = await $api.delete(`/orders/cart/items/${id}`);
      if (response.status === 204) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        toast.success("Носок удален!");
      }
    } catch (error) {
      console.error("Ошибка удаления: ", error);
      toast.success("Ошибка удаления!");
    }
  };

  const updateToProduct = async (product, event) => {
    try {
      setIsLoading(true);

      if (event === "decrease" && product.quantity <= 1) {
        await removeToCart(product.id);
        return null;
      }

      const response = await $api.put(`/orders/cart/items/${product.id}`, {
        action: event,
      });

      if (response.status === 200) {
        setProducts((prev) =>
          prev.map((p) =>
            p.id === product.id
              ? { ...p, quantity: p.quantity + (event === "increase" ? 1 : -1) }
              : p,
          ),
        );
        toast.error("Обновление успешно!");
      }
    } catch (error) {
      console.error("Ошибка обновления: ", error);
      toast.error("Ошибка обновления!");
    } finally {
      setIsLoading(false);
    }
  };

  const orderToCart = async () => {
    setIsLoading(true);
    try {
      if (products.length < 1) return toast.error("Корзина пуста!");

      const response = await $api.post("/orders", {
        products: products,
        totalSum: sumCart,
        email: user.email,
      });

      if (response.status === 200 || response.status === 201) {
        setProducts([]);
        toast.success("Заказ оформлен!");
      }
    } catch (error) {
      console.error("Ошибка: ", error);
      toast.error("Ошибка оформления заказа!");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div>Загрузка...</div>;
  }

  return (
    <div className="w-[1280px] flex flex-col items-start gap-8 px-8 pt-12">
      <div className="text-[#101828] font-inter text-[30px] font-extrabold leading-9 tracking-[0.396px] flex-1">
        Корзина
      </div>

      <div className="flex flex-col items-start self-stretch rounded-[10px] bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.10),0_1px_2px_-1px_rgba(0,0,0,0.10)]">
        {products.length === 0 ? (
          <div className="flex items-center justify-center w-full h-64">
            <p className="text-[#6A7282] font-inter text-lg font-normal">
              Корзина пока что пуста
            </p>
          </div>
        ) : (
          <>
            {products.map((product) => (
              <div
                key={product?.id}
                className="flex items-center self-stretch gap-6 px-6 h-36 shrink-0"
              >
                <div className="flex w-[95px] h-[95px] p-1 px-2 justify-center items-center rounded-lg border border-[#E5E7EB] bg-[#F9FAFB]">
                  <div className="flex w-20 h-[94px] justify-center items-center shrink-0">
                    <Sock
                      color={product?.color?.code}
                      pattern={product?.pattern?.filename || null}
                      image={product?.picture?.filename || null}
                    />
                  </div>
                </div>

                <div className="flex h-[74px] flex-col items-start gap-1 flex-1">
                  <div className="flex items-start justify-between w-full h-6 shrink-0">
                    <p className="flex justify-center items-center text-[#101828] font-inter text-base font-medium leading-6 tracking-[-0.312px]">
                      Custom Sock Design
                    </p>
                    <p>{product?.price * product?.quantity}₽</p>
                  </div>

                  <div className="flex items-center w-full h-5 gap-2 shrink-0">
                    <h2 className="text-[#6A7282] font-inter text-sm font-normal leading-5 tracking-[-0.15px]">
                      Цвет:
                    </h2>
                    <div
                      className="w-3 h-3 rounded-full border border-[#D1D5DC]"
                      style={{ backgroundColor: product?.color?.code }}
                    />
                    <h2 className="text-[#6A7282] font-inter text-sm font-normal leading-5 tracking-[-0.15px]">
                      Узор: {product?.pattern?.name}, Картинка:{" "}
                      {product?.picture?.name}
                    </h2>
                  </div>

                  <div className="flex items-end justify-between flex-1 w-full">
                    <div className="flex w-[72.57px] h-[26px] items-center shrink-0 rounded-lg border border-[#D1D5DC]">
                      <button
                        className="flex items-center justify-center w-6 h-6 shrink-0"
                        onClick={() => updateToProduct(product, "decrease")}
                      >
                        -
                      </button>

                      <div className="flex w-[22.57px] pr-[7.57px] pl-2 justify-center items-center shrink-0 text-[#0F172B] font-inter text-sm font-medium leading-5 tracking-[-0.15px]">
                        {product?.quantity || 1}
                      </div>

                      <button
                        className="flex items-center justify-center flex-1 h-6"
                        onClick={() => updateToProduct(product, "increase")}
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeToCart(product.id)}
                      className="flex w-[75.93px] h-5 items-start shrink-0 justify-center gap-1 text-[#4F39F6] text-center font-inter text-sm font-medium leading-5 tracking-[-0.15px]"
                    >
                      delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}

        <div className="flex h-[169px] py-6 px-6 pt-[25px] flex-col items-start gap-0.5 shrink-0 self-stretch border-t border-solid border-gray-200">
          <div className="flex items-start self-stretch justify-between h-6 shrink-0">
            <strong className="flex items-center justify-center">Итого</strong>
            <strong className="flex w-[44.352px] justify-center items-center">
              {sumCart}₽
            </strong>
          </div>

          <p className="flex items-center self-stretch text-[#6A7282] font-inter text-sm font-normal leading-5 tracking-[-0.15px]">
            Доставка рассчитывается при оформлении.
          </p>

          <button
            onClick={orderToCart}
            className="flex h-[50px] px-6 py-3 justify-center items-center shrink-0 self-stretch rounded-lg border border-transparent bg-[#4F39F6] shadow-[0_1px_3px_0_rgba(0,0,0,0.10),0_1px_2px_-1px_rgba(0,0,0,0.10)]"
          >
            <p className="text-white text-center font-inter text-base font-medium leading-6 tracking-[-0.312px]">
              Оформить заказ
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}