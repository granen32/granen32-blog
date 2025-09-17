import { PaginationItemProps } from './types';

import { Button } from '@/components/ui/Button';
import { CommonSize } from '@/constant/ui/common';
import { cn } from '@/utils/cn';

export const PaginationItem = ({
  page,
  isCurrent = false,
  disabled = false,
  onClick,
  buttonSize = CommonSize.MEDIUM,
}: PaginationItemProps) => {
  const handleClick = () => {
    if (!disabled && !isCurrent) {
      onClick(page);
    }
  };

  const buttonType = isCurrent ? 'primary' : 'secondary';

  return (
    <Button
      size={buttonSize as CommonSize}
      type={buttonType}
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        'min-w-[40px] h-[40px] p-0',
        isCurrent && 'bg-[rgba(102,73,239,1)] text-white',
        !isCurrent && !disabled && 'hover:bg-gray-50',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
      buttonText={page.toString()}
    />
  );
};
