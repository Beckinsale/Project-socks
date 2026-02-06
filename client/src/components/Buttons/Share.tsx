import { Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ShareProps } from '../../types/buttons';
import { toast } from 'sonner';

export default function Share({
  sockId,
  showText = false,
  isBadge = false,
  className,
  children,
  ...props
}: ShareProps) {
  const handleShare = async () => {
    if (!sockId) {
      toast.error('Не удалось создать ссылку');
      return;
    }

    const shareUrl = `${window.location.origin}/create/${sockId}`;

    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success('Ссылка скопирована!');
    } catch (err) {
      console.error('Ошибка копирования:', err);
      toast.error('Не удалось скопировать ссылку');
    }
  };

  if (isBadge) {
    return (
      <Button
        variant="outline"
        className={cn(
          'border-gray-200 z-20 flex-1 w-8 h-8 top-2 left-2 rounded-full text-slate-600 select-none absolute [&_svg]:size-3.5',
          className,
        )}
        onClick={handleShare}
        {...props}
      >
        <Share2 />
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      className={cn(
        'border-gray-200 flex h-14 w-full sm:w-14 rounded-xl text-slate-600 shrink-0 select-none text-md',
        className,
      )}
      onClick={handleShare}
      {...props}
    >
      <Share2 className="w-5 h-5" />
      <span className="ml-2 sm:hidden">Поделиться</span>
    </Button>
  );
}
