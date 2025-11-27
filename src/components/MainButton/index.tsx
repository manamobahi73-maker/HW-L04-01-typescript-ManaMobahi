import { Button, type ButtonProps } from "@mui/material";

interface MainButtonProps extends ButtonProps {
  title?: string;
  isSelected?: boolean;
  icon?: string;
}

const MainButton = ({
  onClick,
  color,
  title,
  type,
  isSelected,
  icon,
}: MainButtonProps) => {
  let buttonColor = color;
  let backgroundColor = "rgba(107, 114, 128, 0.3)";
  let borderColor = "rgba(107, 114, 128, 0.5)";

  if (isSelected) {
    if (color === "success") {
      backgroundColor = "rgba(34, 197, 94, 0.3)";
      borderColor = "rgba(34, 197, 94, 0.6)";
      buttonColor = "success";
    } else if (color === "error") {
      backgroundColor = "rgba(239, 68, 68, 0.3)";
      borderColor = "rgba(239, 68, 68, 0.6)";
      buttonColor = "error";
    }
  }

  return (
    <Button
      variant="outlined"
      color={isSelected ? buttonColor : "inherit"}
      onClick={onClick}
      type={type}
      sx={{
        borderRadius: "12px",
        textTransform: "capitalize",
        borderColor: borderColor,
        backgroundColor: backgroundColor,
        color: isSelected
          ? color === "success"
            ? "#22c55e"
            : "#ef4444"
          : "rgba(255, 255, 255, 0.7)",
        transition: "all 0.3s ease",
        "&:hover": {
          backgroundColor: isSelected
            ? backgroundColor
            : "rgba(107, 114, 128, 0.4)",
          borderColor: borderColor,
        },
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      {icon && <span style={{ fontSize: "18px" }}>{icon}</span>}
      {title}
    </Button>
  );
};

export default MainButton;
