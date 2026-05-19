import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
function Login({ setUser }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const [err, setErr] = useState("");

  async function onSubmit(data) {
    console.log(data);  
    setErr("");
    try {
      const x = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          username: data.username,
          password: data.password,
        }),
      });


      if (!x.ok) {
        const res = await x.json();
        throw new Error(res.message);
      }

      setUser({ username: data.username });
      navigate("/");
    } catch (error) {
      setErr(error.message);
    }
  }
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label>Tài khoản</label>
        <br />
        <input
          type="text"
          placeholder="Nhập tài khoản"
          {...register("username", {
            required: "Không được để trống tài khoản",
          })}
        />
        {errors.username && (
          <div style={{ color: "red" }}>{errors.username.message}</div>
        )}

        <br />
        <label>Mật khẩu</label>
        <br />
        <input
          type="password"
          placeholder="Nhập mật khẩu"
          {...register("password", {
            required: "Không được để trống mật khẩu",
            minLength: { value: 6, message: "Mật khẩu quá ngắn!" },
          })}
        />
        {errors.password && (
          <div style={{ color: "red" }}>{errors.password.message}</div>
        )}

        <button type="submit">Đăng nhập</button>
      </form>
      {err && <div style={{ color: "red" }}>{err}</div>}
    </div>
  );
}

export default Login;
