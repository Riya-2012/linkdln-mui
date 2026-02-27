import { Components, Theme } from "@mui/material/styles";
import "@mui/material/Paper";


declare module "@mui/material/Paper" {
  interface PaperPropsVariantOverrides {
    elevationCard: true;
  }
}

const MuiCard: Components<Theme>["MuiCard"] = {
  styleOverrides: {
    // root: {
    //   borderRadius: 10,
    //   boxShadow: "none",
    // },
  },
  variants: [
    {
      props: { variant: "elevationCard" },
      style: {
        boxShadow:
          "0px 1px 3px rgba(0, 0, 0, 0.2), 0px 1px 1px rgba(0, 0, 0, 0.14), 0px 2px 1px rgba(0, 0, 0, 0.12)",
        borderRadius: 20,
        border: "1px solid rgba(0, 0, 0, 0.56)",
       
      },
    },
     {
      props: { variant: "elevation" },
      style: {
        boxShadow:
          "0px 1px 3px rgba(0, 0, 0, 0.2), 0px 1px 1px rgba(0, 0, 0, 0.14), 0px 2px 1px rgba(0, 0, 0, 0.12)",
        borderRadius: 20,
        border: "2px solid rgba(0, 0, 0, 0.56)",
       
      },
    },
  ],
};

export default MuiCard;