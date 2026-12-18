import React from 'react';

export interface TopHeaderProps {
  title?: string;
  onOpenSettings?: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ title = 'سُعرة' }) => {
  return (
    <header className="w-full px-4 py-3 border-b flex items-center justify-between">
      <h1 className="text-lg font-bold">{title}</h1>
    </header>
  );
};

export default TopHeader;
