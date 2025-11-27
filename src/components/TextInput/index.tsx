import { TextField } from "@mui/material";

type InputType = "text" | "number" | "date";

const TextInput = ({
  label,
  type,
  onChange,
  ...field
}: {
  label: string;
  type: InputType;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <TextField
      {...field}
      type={type}
      id={label}
      label={label}
      variant="outlined"
      onChange={onChange}
      fullWidth
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "12px",
          backgroundColor: "rgba(107, 114, 128, 0.3)",
          height: "44px",
          "& fieldset": {
            borderColor: "rgba(107, 114, 128, 0.5)",
          },
          "&:hover fieldset": {
            borderColor: "rgba(107, 114, 128, 0.7)",
          },
          "&.Mui-focused fieldset": {
            borderColor: "rgba(107, 114, 128, 0.9)",
          },
        },
        "& .MuiOutlinedInput-input": {
          color: "rgba(255, 255, 255, 0.9)",
          padding: "10px 12px",
        },
        "& .MuiInputBase-input::placeholder": {
          color: "rgba(255, 255, 255, 0.5)",
          opacity: 1,
        },
        "& .MuiInputLabel-root": {
          color: "rgba(255, 255, 255, 0.9)",
          "&.Mui-focused": {
            color: "rgba(255, 255, 255, 0.9)",
          },
        },
        "& .MuiSvgIcon-root": {
          color: "rgba(255, 255, 255, 0.9)",
        },
      }}
    />
  );
};

export default TextInput;
