import { useState, FormEvent } from "react";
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
import { Eye, EyeOff } from "lucide-react";
import $api, { setAccessToken } from "../../../shared/axios.instance";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserType } from "@/types/auth";

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();
  const { setUser } = useOutletContext<{ setUser: (user: UserType | null) => void }>();

  const loginHandler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    const newErrors: Record<string, string> = {};

    if (!data.email || typeof data.email !== "string" || data.email.trim() === "") {
      newErrors.email = "Email не может быть пустым";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "Некорректный формат Email";
    }

    if (!data.password || typeof data.password !== "string" || data.password.trim() === "") {
      newErrors.password = "Пароль не может быть пустым";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    try {
      const response = await $api.post("/user/login", data);
      if (response && response.status === 200) {
        setAccessToken(response.data.accessToken);
        setUser(response.data.user);
        navigate("/profile");
      }
    } catch (error: any) {
      if (error.response && error.response.data) {
        setErrors(error.response.data);
      } else {
        console.error("Ошибка логина: ", error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center w-full max-w-lg">
        <div className="w-8 h-8 border-b-2 border-gray-900 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mt-10 mb-10 overflow-hidden bg-white shadow-xl rounded-2xl">
      <Card className="border-0 shadow-none">
        <CardHeader className="px-12 pt-10 pb-6 text-center">
          <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-linear-to-r from-purple-500 to-indigo-600">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              ></path>
            </svg>
          </div>
          <CardTitle className="text-3xl font-bold text-gray-900">
            Вход в аккаунт
          </CardTitle>
          <CardDescription className="mt-2 text-gray-600">
            Добро пожаловать
          </CardDescription>
        </CardHeader>
        <CardContent className="px-12 pb-6">
          <form onSubmit={loginHandler}>
            <div className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="email" className="font-medium text-gray-700">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="example@mail.com"
                  required
                  className="w-full h-12 text-base border-gray-300 focus:border-indigo-600 focus:ring-indigo-600"
                  onChange={() => setErrors((prev) => ({ ...prev, email: "" }))}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                )}
              </div>
              <div className="space-y-3">
                <Label htmlFor="password" className="font-medium text-gray-700">
                  Пароль
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    className="w-full h-12 pr-10 text-base border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    placeholder="Введите пароль"
                    onChange={() =>
                      setErrors((prev) => ({ ...prev, password: "" }))
                    }
                  />
                  <button
                    type="button"
                    className="absolute text-gray-400 transition-colors transform -translate-y-1/2 right-3 top-1/2 hover:text-gray-600"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-500">{errors.password}</p>
                )}
              </div>
            </div>
            <Button
              type="submit"
              className="w-full h-12 mt-8 text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700"
              disabled={isLoading}
            >
              {isLoading ? "Вход..." : "Войти"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-4 px-12 pt-6 pb-10">
          {errors.message && (
            <div className="w-full p-4 border border-red-200 rounded-lg bg-red-50">
              <p className="text-center text-red-600">{errors.message}</p>
            </div>
          )}
          <div className="text-center">
            <span className="text-gray-600">Нет аккаунта? </span>
            <Button
              variant="link"
              className="p-0 font-medium text-indigo-600 hover:text-indigo-800"
              onClick={() => navigate("/register")}
            >
              Зарегистрироваться
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
