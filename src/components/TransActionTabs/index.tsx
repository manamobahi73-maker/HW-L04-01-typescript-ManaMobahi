import { Tab, Tabs, type TabsProps } from "@mui/material";

const TransActionTabs = ({ value, onChange }: TabsProps) => {
  return (
    <Tabs
      value={value}
      onChange={onChange}
      textColor="inherit"
      indicatorColor="secondary"
      aria-label="secondary tabs example"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        "& .MuiTabs-flexContainer": {
          justifyContent: "center",
        },
        "& .MuiTab-root": {
          color: "rgba(255, 255, 255, 0.7)",
          textTransform: "capitalize",
          fontSize: "16px",
          fontWeight: 500,
          borderRadius: "8px",
          margin: "0 8px",
          padding: "4px 16px",
          minHeight: "auto",
          transition: "all 0.3s ease",
          "&:hover": {
            color: "rgba(255, 255, 255, 0.9)",
          },
        },
        "& .MuiTab-root.Mui-selected": {
          color: "#ffffff",
          background: "linear-gradient(135deg, #ec4899 0%, #a855f7 100%)",
          fontWeight: 600,
          padding: "4px 16px",
        },
        "& .MuiTabs-indicator": {
          display: "none",
        },
      }}
    >
      <Tab value="all" label="All" />
      <Tab value="income" label="Incomes" />
      <Tab value="expense" label="Expenses" />
    </Tabs>
  );
};

export default TransActionTabs;
