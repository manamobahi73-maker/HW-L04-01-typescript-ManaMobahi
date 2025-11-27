import type { TotalProps } from "./totalType";

interface StyledTotalProps extends TotalProps {
  textColor?: string;
}

const TotalCard = ({ title, amount, bgColor, textColor }: StyledTotalProps) => {
  return (
    <div
      className="flex flex-col gap-2 justify-center px-6 py-4 rounded-2xl backdrop-blur-md flex-1 min-w-0"
      style={{ backgroundColor: bgColor }}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
        {title}
      </p>
      <span className="text-3xl font-bold" style={{ color: textColor }}>
        ${amount.toFixed(2)}
      </span>
    </div>
  );
};

export default TotalCard;
