import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import type { CategorySelectProps } from "./categoryType";

const defaultCategories = [
  { value: "food", label: "Food" },
  { value: "transportation", label: "Transportation" },
  { value: "utilities", label: "Utilities" },
  { value: "entertainment", label: "Entertainment" },
  { value: "other", label: "Other" },
];

const CategorySelect = ({
  category,
  onCategoryChange,
}: CategorySelectProps) => {
  return (
    <FormControl fullWidth>
      <InputLabel id="demo-simple-select-label">Category</InputLabel>
      <Select
        labelId="demo-simple-select-label"
        id="demo-simple-select"
        value={category}
        label="Category"
        onChange={onCategoryChange}
        sx={{
          borderRadius: "12px",
          backgroundColor: "rgba(107, 114, 128, 0.3)",
          height: "44px",
          color: "rgba(255, 255, 255, 0.9)",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(107, 114, 128, 0.5)",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(107, 114, 128, 0.7)",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(107, 114, 128, 0.9)",
          },
          "& .MuiSvgIcon-root": {
            color: "rgba(255, 255, 255, 0.7)",
          },
        }}
      >
        {defaultCategories.map((category) => (
          <MenuItem key={category.value} value={category.value}>
            {category.label}
          </MenuItem>
        ))}
      </Select>
      <InputLabel
        sx={{
          color: "rgba(255, 255, 255, 0.9)",
          "&.Mui-focused": {
            color: "rgba(255, 255, 255, 0.9)",
          },
        }}
      >
        Category
      </InputLabel>
    </FormControl>
  );
};

export default CategorySelect;
