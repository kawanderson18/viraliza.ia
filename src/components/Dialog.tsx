import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "../utils/cn";

interface DialogProps {
  children: ReactNode;
  onDismiss: () => void;
  labelledBy: string;
  className?: string;
}

export default function Dialog({ children, onDismiss, labelledBy, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const node = ref.current!;
    node.showModal();
    return () => node.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
      className={cn("app-dialog", className)}
    >
      <div className="relative">
        <button
          className="circle-button dialog-close"
          onClick={onDismiss}
          aria-label="Fechar"
        >
          <X size={19} />
        </button>
        {children}
      </div>
    </dialog>
  );
}