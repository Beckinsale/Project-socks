import { useEffect, useState } from "react";
import { UserType } from "../../types/auth.ts";
import { ProfilePage } from "../../types/sock.ts";
import $api from "../../../shared/axios.instance.ts";
import { useNavigate, useOutletContext } from "react-router-dom";
import ModalP from "../../components/Profile/ModalP.tsx";
import ProfileForm from "../../components/Profile/ProfileForm.tsx";

export default function Profile() {
  const { user } = useOutletContext<UserType | null>();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [modal, setModal] = useState(false);

  useEffect(() => {
    const getData = async (): Promise<void> => {
      try {
        const [history, mySave] = await Promise.all([
          $api.get("/orders"),
          $api.get("/socks"),
        ]);
        setData({
          history: history.data.data,
          mySave: mySave.data.data,
        });
      } catch (error: any) {
        console.error("Ошибка загрузки данных: ", error);
        if (error.response?.status === 404) {
          navigate("/404", { replace: true });
        }
      } finally {
        setIsLoading(false);
      }
    };
    getData();
  }, [navigate]);

  const updateProfile = async (upProfile) => {
    setIsLoading(true)
    try {
      const response = await $api.put(`/user/${user.id}`, upProfile )
      if (response.status === 204 || response.status === 200){
        // user = {
        //   ...user,
        //   response.data.data
        // }
      }
    } catch (error) {
      console.error("Ошибка загрузки данных: ", error);
    } finally {
        setIsLoading(false);
        setModal(false)
      }
  };

  if (isLoading || !data) {
    return <div>Загрузка...</div>;
  }

  return (
    <div
      style={{
        padding: "10px",
        maxWidth: "1200px",
        margin: "0 auto",
        background: "#f8f9fa",
        minHeight: "100vh",
      }}
    >
      {/* оглавление */}
      <div>
        <h1>Личный кабинет</h1>
        <p>Добро пожаловать, {user?.username}!</p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "30px",
        }}
      >
        {/* Заказы и дизайны */}
        <div style={{ flex: "1", minWidth: "600px" }}>
          {/* история заказов */}
          <div
            style={{
              marginBottom: "30px",
              padding: "30px",
              background: "white",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <h3>История заказов</h3>
            </div>

            <hr />

            {data.history.length > 0 ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "15px",
                }}
              >
                {data.history.map((el) => (
                  <button key={el.id}>{el.name || `Заказ #${el.id}`}</button>
                ))}
              </div>
            ) : (
              <div>
                <p>Вы еще ничего не заказывали</p>
                <button onClick={() => navigate("/create")}>
                  Сделать первый заказ
                </button>
              </div>
            )}
          </div>

          {/* сохраненные дизайны */}
          <div
            style={{
              padding: "30px",
              background: "white",
            }}
          >
            <div>
              <h3>Мои сохраненные дизайны</h3>
            </div>

            <hr />

            {data.mySave.length > 0 ? (
              <div
                style={{
                  display: "grid",
                  gap: "15px",
                }}
              >
                {data.mySave.map((el) => (
                  <div
                    key={el.id}
                    style={{
                      padding: "15px",
                      background: "#f9fafb",
                      textAlign: "center",
                    }}
                  >
                    <p>{el.name || `Дизайн #${el.id}`}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <p>У вас нет сохраненных дизайнов</p>
              </div>
            )}
          </div>
        </div>

        {/* Карточка профиля */}
        <div
          style={{
            position: "sticky",
          }}
        >
          {/* прилепляется к позиции + top 0  */}
          <div
            style={{
              padding: "30px",
              background: "white",
            }}
          >
            {/* аватар */}
            <div>{user?.username?.charAt(0).toUpperCase() || "U"}</div>

            {/* имя */}
            <h3>{user?.username || "Пользователь"}</h3>

            {/* mail */}
            <p>{user?.email || "email@example.com"}</p>

            <hr />

            {/* дата регистрации */}
            <div
              style={{
                display: "flex",
                gap: "10px",
                marginBottom: "20px",
              }}
            >
              <div>
                <p>С нами с</p>
                <p>
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString("ru-RU", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "февраля 2222"}
                </p>
              </div>
            </div>

            {/* Кнопка редактирования */}
            <button onClick={() => setModal(true)} style={{
                display: "flex",
                cursor: "pointer"
              }}>
              Редактировать профиль
            </button>
            <ModalP visible={modal} setVisible={setModal}>
              <ProfileForm update={updateProfile} initProfile={user} setModal={setModal}/> 
            </ModalP>
          </div>
        </div>
      </div>
    </div>
  );
}
