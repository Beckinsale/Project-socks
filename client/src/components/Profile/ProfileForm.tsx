import { useEffect, useState, ChangeEvent, SubmitEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, Loader2 } from 'lucide-react';

interface ProfileFormProps {
  update: (data: { username: string; email: string }) => Promise<void>;
  initProfile: { username?: string; email?: string } | null;
  setModal: (open: boolean) => void;
  isLoading?: boolean;
  serverError?: string;
}

export default function ProfileForm({
  update,
  initProfile,
  setModal,
  isLoading = false,
  serverError = '',
}: ProfileFormProps) {
  const [profile, setProfile] = useState({
    username: initProfile?.username || '',
    email: initProfile?.email || '',
  });

  const [localError, setLocalError] = useState<string>(serverError);

  const changeHandler = (field: string, value: string) => {
    setProfile({ ...profile, [field]: value });
    if (localError) setLocalError('');
  };

  useEffect(() => {
    setLocalError(serverError);
  }, [serverError]);

  const submitHandler = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    update(profile);
  };

  return (
    <form onSubmit={submitHandler} className="grid gap-6 py-4">
      {localError && (
        <div className="flex items-center gap-2 p-3 text-sm text-red-600 border border-red-200 rounded-lg bg-red-50 animate-in fade-in slide-in-from-top-1">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{localError}</span>
        </div>
      )}
      <div className="grid gap-2">
        <Label htmlFor="username">Имя пользователя</Label>
        <Input
          id="username"
          value={profile.username}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setProfile({ ...profile, username: e.target.value })
          }
          placeholder="Введите имя"
          disabled={isLoading}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Электронная почта</Label>
        <Input
          id="email"
          type="email"
          value={profile.email}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            changeHandler('email', e.target.value)
          }
          placeholder="name@example.com"
          disabled={isLoading}
          className={
            localError ? 'border-red-300 focus-visible:ring-red-300' : ''
          }
        />
      </div>
      <div className="flex justify-end gap-3 mt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => setModal(false)}
          disabled={isLoading}
        >
          Отмена
        </Button>
        <Button
          type="submit"
          disabled={isLoading}
          className="transition-all bg-indigo-600 shadow-lg hover:bg-indigo-700 shadow-indigo-200"
        >
          {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
          Сохранить изменения
        </Button>
      </div>
    </form>
  );
}
