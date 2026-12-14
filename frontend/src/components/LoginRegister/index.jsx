import React, { useState } from "react";
import fetchModel from "../../lib/fetchModelData";

const emptyRegister = {
  first_name: "",
  last_name: "",
  location: "",
  description: "",
  occupation: "",
  login_name: "",
  password: "",
  confirm_password: "",
};

function LoginRegister({ onLogin }) {
  const [login, setLogin] = useState({
    login_name: "",
    password: "",
  });

  const [register, setRegister] = useState(emptyRegister);
  const [message, setMessage] = useState("");

  // Đăng nhập
  async function handleLogin(event) {
    event.preventDefault();

    try {
      const user = await fetchModel("/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(login),
      });

      onLogin(user);
    } catch (error) {
      setMessage(error.message);
    }
  }

  // Thay đổi dữ liệu đăng ký
  function handleChange(event) {
    setRegister({
      ...register,
      [event.target.name]: event.target.value,
    });
  }

  // Đăng ký
  async function handleRegister(event) {
    event.preventDefault();

    if (register.password !== register.confirm_password) {
      setMessage("Mật khẩu xác nhận không khớp");
      return;
    }

    const newUser = { ...register };
    delete newUser.confirm_password;

    try {
      await fetchModel("/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });

      setMessage("Đăng ký thành công. Bạn có thể đăng nhập.");
      setRegister({ ...emptyRegister });
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Login name"
          value={login.login_name}
          onChange={(e) =>
            setLogin({ ...login, login_name: e.target.value })
          }
          required
        />
        <br />

        <input
          type="password"
          placeholder="Password"
          value={login.password}
          onChange={(e) =>
            setLogin({ ...login, password: e.target.value })
          }
          required
        />
        <br />

        <button type="submit">Login</button>
      </form>

      <hr />

      <h2>Register</h2>

      <form onSubmit={handleRegister}>
        <input
          name="first_name"
          placeholder="First name"
          value={register.first_name}
          onChange={handleChange}
          required
        />
        <br />

        <input
          name="last_name"
          placeholder="Last name"
          value={register.last_name}
          onChange={handleChange}
          required
        />
        <br />

        <input
          name="location"
          placeholder="Location"
          value={register.location}
          onChange={handleChange}
        />
        <br />

        <input
          name="occupation"
          placeholder="Occupation"
          value={register.occupation}
          onChange={handleChange}
        />
        <br />

        <textarea
          name="description"
          placeholder="Description"
          value={register.description}
          onChange={handleChange}
        />
        <br />

        <input
          name="login_name"
          placeholder="Login name"
          value={register.login_name}
          onChange={handleChange}
          required
        />
        <br />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={register.password}
          onChange={handleChange}
          required
        />
        <br />

        <input
          name="confirm_password"
          type="password"
          placeholder="Confirm password"
          value={register.confirm_password}
          onChange={handleChange}
          required
        />
        <br />

        <button type="submit">Register Me</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default LoginRegister;