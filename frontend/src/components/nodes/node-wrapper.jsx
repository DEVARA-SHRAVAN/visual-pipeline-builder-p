import { Handle, Position } from "reactflow";
import { XCircle } from "lucide-react";
import { useStore } from "../store";
import { Card } from "../ui/card";

export const NodeWrapper = ({ title, children, handles, id, icon: Icon }) => {
  const removeNode = useStore((state) => state.removeNode);

  const getLabelStyle = (position) => {
    switch (position) {
      case Position.Left:
        return "absolute -translate-x-[calc(100%+8px)] top-2";
      case Position.Right:
        return "absolute translate-x-[8px] top-2";
      case Position.Top:
        return "absolute left-3 -translate-y-[calc(100%+8px)]";
      case Position.Bottom:
        return "absolute left-3 translate-y-[8px]";
      default:
        return "";
    }
  };

  return (
    <Card
  className="
    group relative w-[250px] p-5 rounded-xl
    bg-white dark:bg-neutral-900
    text-gray-900 dark:text-white

    border border-gray-300 dark:border-neutral-700
    transition-all duration-200

    hover:-translate-y-1 hover:shadow-lg
    data-[selected=true]:ring-2
    data-[selected=true]:ring-indigo-500
  "
>

      {/* DELETE */}
      <button
        onClick={() => removeNode(id)}
        className="absolute top-2 right-2 text-gray-400 hover:text-white"
      >
        <XCircle size={18} />
      </button>

      {/* HANDLES */}
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
          className="
            !w-3 !h-3
            !bg-indigo-500
            border-2 border-black
            shadow-md
            hover:scale-110
          "
        >
          {handle.label && (
            <span
              className={`
                ${getLabelStyle(handle.position)}
                text-xs font-medium
                text-white
                bg-black/70
                px-2 py-0.5 rounded
                whitespace-nowrap pointer-events-none
              `}
            >
              {handle.label}
            </span>
          )}
        </Handle>
      ))}

      {/* HEADER (THIS WAS THE MAIN ISSUE) */}
      <div className="mb-3 flex items-center gap-2 text-white">
        <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
          <Icon className="w-4 h-4 text-white" />
        </div>
        <span className="text-sm font-semibold text-white">
          {title}
        </span>
      </div>

      {children}
    </Card>
  );
};
