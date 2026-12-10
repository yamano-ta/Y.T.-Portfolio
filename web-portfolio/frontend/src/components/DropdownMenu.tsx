import React from "react";

interface DropdownMenuProps {
  children: React.ReactNode;
}

export default function DropdownMenu({ children }: DropdownMenuProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <div>
      <div
        className={`relative transition-all duration-500 ease-in-out overflow-hidden ${
          isOpen
            ? "max-h-400 opacity-100" // 表示
            : "max-h-30 opacity-100" // 非表示
        }`}
      >
        <div>{children}</div>
        <div
          className={`absolute inset-x-0 bottom-0 h-12 bg-linear-to-b from-transparent to-[#f3f1ed] pointer-events-none transition-opacity duration-200 ${
            isOpen ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="mt-3 px-3 pt-1 pb-1.5 to-zinc-950 text-[#f3f1ed] button-setting font-medium rounded-3xl"
      >
        {isOpen ? "詳細を閉じる ▲" : "詳細を開く ▼"}
      </button>
    </div>
  );
}
