import { styled, TextField } from "@mui/material";

const CustomField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    backgroundColor: "#a1a1a11f",
    borderRadius: 8,

    "& fieldset": {
      borderColor: "#a1a1a11f",
    },

    "&.Mui-focused fieldset": {
      // borderColor: theme.palette.secondary.main,
      borderWidth: 2,
    },
    "&.Mui-focused": {
      // backgroundColor: "#ececec17",
    },
  },
  "& .MuiInputBase-input": {
    color: "#9c9c9cff",
    "&::placeholder": {
      color: "#9c9c9cff", 
      opacity: 1, 
    },
  },
  "& .MuiInputLabel-root": {
    color: "#9c9c9cff", 
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: theme.palette.secondary.main,
  },
}));

export default CustomField;
