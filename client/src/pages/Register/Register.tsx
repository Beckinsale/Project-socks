import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Eye, EyeOff, User } from "lucide-react";
import $api, { setAccessToken } from "../../../shared/axios.instance";
import { Label } from "@radix-ui/react-dropdown-menu";
import { Input } from "@mui/material";

export default function Register() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { setUser } = useOutletContext();

  const registerHandler = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    const newErrors = {};

    if (!data.username || data.username.trim() === "") {
      newErrors.username = "Имя пользователя не может быть пустым";
    }

    if (!data.email || data.email.trim() === "") {
      newErrors.email = "Email не может быть пустым";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "Некорректный формат Email";
    }

    if (!data.password || data.password.trim() === "") {
      newErrors.password = "Пароль не может быть пустым";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    const dataResult = {
      ...data,
    };

    try {
      const response = await $api.post("/user/register", dataResult);
      if (response && response.status === 200) {
        setAccessToken(response.data.accessToken);
        setUser(response.data.user);
        navigate("/profile");
      }
    } catch (error) {
      if (error.response && error.response.data) {
        setErrors(error.response.data);
      } else {
        console.log("Ошибка регистрации: ", error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-lg flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden mt-10 mb-10">
      <Card className="border-0 shadow-none">
        <CardHeader className="text-center pb-6 pt-10 px-12">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-indigo-600">
            <User className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-3xl font-bold text-gray-900">
            Регистрация
          </CardTitle>
          <CardDescription className="text-gray-600 mt-2">
            Создайте новый аккаунт
          </CardDescription>
        </CardHeader>
        <CardContent className="px-12 pb-6">
          <form onSubmit={registerHandler}>
            <div className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="username" className="text-gray-700 font-medium">
                  Имя пользователя
                </Label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="Введите имя пользователя"
                  required
                  className="h-12 w-full text-base border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                  onChange={() =>
                    setErrors((prev) => ({ ...prev, username: "" }))
                  }
                />
                {errors.username && (
                  <p className="text-sm text-red-500 mt-1">{errors.username}</p>
                )}
              </div>
              <div className="space-y-3">
                <Label htmlFor="email" className="text-gray-700 font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="example@mail.com"
                  required
                  className="h-12 w-full text-base border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                  onChange={() => setErrors((prev) => ({ ...prev, email: "" }))}
                />
                {errors.email && (
                  <p className="text-sm text-red-500 mt-1">{errors.email}</p>
                )}
              </div>
              <div className="space-y-3">
                <Label htmlFor="password" className="text-gray-700 font-medium">
                  Пароль
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    className="h-12 w-full text-base border-gray-300 focus:border-purple-500 focus:ring-purple-500 pr-10"
                    placeholder="Введите пароль"
                    onChange={() =>
                      setErrors((prev) => ({ ...prev, password: "" }))
                    }
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-red-500 mt-1">{errors.password}</p>
                )}
              </div>
            </div>
            <Button
              type="submit"
              className="w-full h-12 text-base font-medium mt-8 bg-purple-600 hover:bg-purple-700 text-white"
              disabled={isLoading}
            >
              {isLoading ? "Регистрация..." : "Зарегистрироваться"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-4 px-12 pb-10 pt-6">
          {errors.message && (
            <div className="w-full p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-center">{errors.message}</p>
            </div>
          )}
          <div className="text-center">
            <span className="text-gray-600">Уже есть аккаунт? </span>
            <Button
              variant="link"
              className="text-purple-600 hover:text-purple-800 p-0 font-medium"
              onClick={() => navigate("/login")}
            >
              Войти
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
