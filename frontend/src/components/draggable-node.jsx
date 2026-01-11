import { cn } from "../lib/utils";
import { Button } from "./ui/button";

export const DraggableNode = ({ type, label, icon: Icon, className }) => {
  const onDragStart = (event, nodeType) => {
    event.stopPropagation();
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify({ nodeType })
    );
    event.dataTransfer.effectAllowed = "move";

    document.body.style.cursor = "grabbing";
  };

  const onDragEnd = () => {
    document.body.style.cursor = "default";
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, type)}
      onDragEnd={onDragEnd}
      className="cursor-grab active:cursor-grabbing"
    >
      <Button
        variant="secondary"
        className={cn(
          `
          flex flex-col items-center justify-center gap-1
          h-16 w-16 aspect-square p-2
          
          bg-gray-100 text-gray-800
          dark:bg-neutral-800 dark:text-gray-100

          border border-gray-300 dark:border-neutral-700
          rounded-lg

          hover:bg-gray-200 dark:hover:bg-neutral-700
          transition-colors
          
          pointer-events-none
          `,
          className
        )}
      >
        <Icon className="h-6 w-6" />
        <span className="text-xs font-medium text-center leading-tight">
          {label}
        </span>
      </Button>
    </div>
  );
};
