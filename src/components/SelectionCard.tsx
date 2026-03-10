import { cn } from "@/lib/utils";

interface SelectionCardProps {
  label: string;
  description?: string;
  icon?: React.ReactNode;
  selected?: boolean;
  onClick: () => void;
}

const SelectionCard = ({ label, description, icon, selected, onClick }: SelectionCardProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full p-4 sm:p-5 rounded-xl border-2 text-left transition-all duration-200 hover:scale-[1.02]",
        selected
          ? "border-primary bg-primary/5 shadow-md"
          : "border-border bg-card hover:border-accent/50 hover:shadow-sm"
      )}
    >
      <div className="flex items-center gap-3">
        {icon && (
          <div className={cn(
            "w-10 h-10 rounded-lg flex items-center justify-center text-lg",
            selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          )}>
            {icon}
          </div>
        )}
        <div>
          <p className={cn("font-semibold text-sm sm:text-base", selected ? "text-primary" : "text-foreground")}>
            {label}
          </p>
          {description && (
            <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
          )}
        </div>
      </div>
    </button>
  );
};

export default SelectionCard;
