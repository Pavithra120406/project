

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

const Register = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleClickShowPassword = (type) => {
    console.log(type);
    if (type == "password") {
      setShowPass(!showPass);
    } else if (type == "cpassword") {
      setShowConfirm(!showConfirm);
    }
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
    if (userDetails.password != userDetails.confirm_password) {
      alert("Password are mismatched!");
      return;
    }
    console.log("user details :::", userDetails);
  };

  useEffect(() => {
    console.log("Mounting....Register");
    return () => {
      console.log("Unmounting.....Register");
    };
  }, []); // component mounting
  return (
    <>
      <Typography variant="h4"> Register </Typography>
      <Box sx={{ mb: 2, mt: 2 }}>
        <TextField
          name="username"
          variant="outlined"
          label="User name"
          placeholder="Enter your username"
          onChange={handleChange}
          value={userDetails.username}
          sx={{ width: "40%" }}
        />
      </Box>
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
                <IconButton onClick={() => handleClickShowPassword("password")}>
                  {showPass ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              </InputAdornment>
            }
          />
        </FormControl>
      </Box>
      <Box sx={{ mb: 2 }}>
        <FormControl sx={{ width: "40%" }}>
          <InputLabel>Confirm Password</InputLabel>
          <OutlinedInput
            name="confirm_password"
            type={showConfirm ? "text" : "password"}
            variant="outlined"
            label="Confirm Password"
            placeholder="Enter your Confirm password"
            onChange={handleChange}
            value={userDetails.confirm_password}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  onClick={() => handleClickShowPassword("cpassword")}
                >
                  {showConfirm ? <VisibilityOffIcon /> : <VisibilityIcon />}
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
        If you're already have account. Go to{" "}
        <Button variant="outlined" onClick={() => navigate("/")}>
          Login
        </Button>
      </Typography>
    </>
  );
};

export default Register;