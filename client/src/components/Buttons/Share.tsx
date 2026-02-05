import { Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ShareProps } from '../../types/buttons';
import { toast } from 'sonner';

export default function Share({
  className,
  children,
  ...props
}: ShareProps) {
  return (
    <Button
      variant="outline"
      className={cn(
        'flex-1 border-gray-200 h-14 sm:w-14 rounded-xl text-slate-600',
      )}
      onClick={() => toast.success('Ссылка скопирована!')}
      {...props}
    >
      <Share2 className="w-5 h-5" />
      <span className="ml-2 sm:hidden">Поделиться</span>
    </Button>
  );
}
