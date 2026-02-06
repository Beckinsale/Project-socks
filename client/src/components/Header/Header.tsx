import { Dispatch, SetStateAction, useState } from 'react';
import { UserType } from '@/types/auth';
import { Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  ShoppingCart,
  User,
  Menu,
  LogOut,
  Settings,
  LogIn,
  UserPlus,
  Sparkles,
} from 'lucide-react';

import $api, { setAccessToken } from '../../../shared/axios.instance';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useRefresh } from '@/common/RefreshContext';

interface HeaderProps {
  user: UserType | null;
  setUser: Dispatch<SetStateAction<UserType | null>>;
}

export default function Header({ user, setUser }: HeaderProps) {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount, favoritesCount } = useRefresh();

  const logoutHandler = async () => {
    try {
      await $api.post('/user/logout');
      setUser(null);
      setAccessToken('');
      navigate('/');
    } catch (error) {
      console.log(error);
    }
  };

  const navLinks = [{ href: '/create', label: 'Создать носок' }];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="container flex items-center justify-between w-full h-16 px-4 mx-auto max-w-7xl md:px-14 ">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute transition duration-1000 rounded-lg opacity-25 -inset-1 bg-linear-to-r from-purple-600 to-pink-600 blur group-hover:opacity-75 group-hover:duration-200"></div>
            <span className="relative text-3xl font-black tracking-tighter text-purple-600 uppercase">
              Socky
            </span>
          </div>
          <Sparkles className="w-6 h-6 text-purple-500 transition-colors group-hover:text-pink-500" />
        </Link>
        <nav className="items-center hidden gap-8 text-sm font-medium md:flex text-muted-foreground">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="transition-colors hover:text-indigo-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="items-center hidden gap-2 md:flex">
          {user ? (
            <>
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="cursor-pointer text-muted-foreground hover:text-indigo-600"
                  onClick={() => navigate('/favorites')}
                >
                  <Heart className="w-5 h-5" />
                  <span className="sr-only">Избранное</span>
                </Button>
                {favoritesCount > 0 && (
                  <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white pointer-events-none">
                    {favoritesCount}
                  </span>
                )}
              </div>
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="cursor-pointer text-muted-foreground hover:text-indigo-600"
                  onClick={() => navigate('/cart')}
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span className="sr-only">Корзина</span>
                </Button>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white ring-2 ring-white pointer-events-none">
                    {cartCount}
                  </span>
                )}
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="cursor-pointer text-muted-foreground hover:text-indigo-600"
                  >
                    <User className="w-5 h-5" />
                    <span className="sr-only">Профиль</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="flex items-center w-full text-center text-md">
                    <User className="w-4 h-4 mr-4" />
                    &nbsp;
                    <span>{user.username}</span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="flex w-full cursor-pointer">
                      <Settings className="w-4 h-4 mr-2" />
                      <span>Личный кабинет</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={logoutHandler}
                    className="text-red-600 cursor-pointer focus:text-red-600 focus:bg-red-50"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    <span>Выйти</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" asChild>
                <Link to="/login">Войти</Link>
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700" asChild>
                <Link to="/register">Регистрация</Link>
              </Button>
            </div>
          )}
        </div>
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-75">
              <div className="flex flex-col gap-6 mt-8">
                <span className="text-2xl font-black tracking-tighter text-indigo-600 uppercase">
                  Socky
                </span>
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className="text-lg font-medium hover:text-indigo-600"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="w-full h-px my-2 bg-border" />
                  {user ? (
                    <>
                      <Link
                        to="/profile"
                        className="flex items-center gap-2 text-lg font-medium hover:text-indigo-600"
                        onClick={() => setIsOpen(false)}
                      >
                        <User className="w-5 h-5" /> Личный кабинет (
                        {user.username})
                      </Link>
                      <button
                        className="flex items-center gap-2 text-lg font-medium text-left text-red-600 hover:text-red-700"
                        onClick={() => {
                          logoutHandler();
                          setIsOpen(false);
                        }}
                      >
                        <LogOut className="w-5 h-5" /> Выйти
                      </button>
                    </>
                  ) : (
                    <div className="flex flex-col gap-3">
                      <Button
                        variant="outline"
                        className="justify-start w-full"
                        asChild
                        onClick={() => setIsOpen(false)}
                      >
                        <Link to="/login">
                          <LogIn className="w-4 h-4 mr-2" /> Войти
                        </Link>
                      </Button>
                      <Button
                        className="justify-start w-full bg-indigo-600 hover:bg-indigo-700"
                        asChild
                        onClick={() => setIsOpen(false)}
                      >
                        <Link to="/register">
                          <UserPlus className="w-4 h-4 mr-2" /> Регистрация
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
