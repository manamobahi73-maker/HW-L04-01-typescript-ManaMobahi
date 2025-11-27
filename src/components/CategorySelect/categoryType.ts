import type { SelectChangeEvent } from "@mui/material";

export interface CategorySelectProps {
  category: string;
  onCategoryChange: (e: SelectChangeEvent<string>) => void;
}
