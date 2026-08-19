
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import {
  Box,
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    email: "",
    password: "",
  });
  const [showPass, setShowPass] = useState(false);

  const handleClickShowPassword = () => {
    setShowPass(!showPass);
  };

  const handleChange = (event) => {
    console.log("handleChange :::", event.target.name, event.target.value);
    const { name, value } = event.target;
    setUserDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    console.log("user details :::", userDetails);
  };

  useEffect(() => {
    console.log("Mounting....Login");
    return () => {
      console.log("Unmounting.....Login");
    };
  }, []); // component mounting
  return (
    <>
      <Typography variant="h4"> Login </Typography>
      <Box sx={{ mb: 2 }}>
        <TextField
          name="email"
          variant="outlined"
          label="Email"
          placeholder="Enter your email"
          onChange={handleChange}
          value={userDetails.email}
          sx={{ width: "40%" }}
        />
      </Box>
      <Box sx={{ mb: 2 }}>
        <FormControl sx={{ width: "40%" }}>
          <InputLabel>Password</InputLabel>
          <OutlinedInput
            name="password"
            type={showPass ? "text" : "password"}
            variant="outlined"
            label="Password"
            placeholder="Enter your password"
            onChange={handleChange}
            value={userDetails.password}
            endAdornment={
              <InputAdornment position="end">
                <IconButton onClick={handleClickShowPassword}>
                  {showPass ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              </InputAdornment>
            }
          />
        </FormControl>
      </Box>
      <Box>
        <Button variant="contained" onClick={handleSubmit}>
          Submit
        </Button>
      </Box>
      <Typography>
        Create New Account Go to{" "}
        <Button variant="outlined" onClick={() => navigate("/register")}>
          Register
        </Button>
      </Typography>
    </>
  );
};

export default Login;