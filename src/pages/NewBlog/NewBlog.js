import React, { useState } from "react";
import { useForm } from "react-hook-form";

function NewBlog() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  async function onClick(data) {
    const blog = JSON.stringify(data);
    try {
      setErr("");
      setMsg("");
      const x = await fetch("http://localhost:8080/api/newpost", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: blog,
      });
      const res = await x.json();
      if (x.ok) {
        setMsg(res.message);
        reset();
      } else {
        throw new Error(res.message);
      }
    } catch (error) {
      setErr(error.message);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onClick)}>
        <h2>Tạo bài viết mới</h2>
        <label htmlFor="input_slug">Slug: </label>
        <input
          id="input_slug"
          type="text"
          placeholder="Nhập slug"
          {...register("slug", {
            required: "Không được để trống slug",
          })}
        />
        {errors.slug && <p style={{color: "red"}}>{errors.slug.message}</p>}

        <br />
        <label htmlFor="input_title">Tiêu đề: </label>
        <input
          id="input_title"
          type="text"
          placeholder="Nhập tiêu đề"
          {...register("title", {
            required: "Không được để trống tiêu đề",
          })}
        />
        {errors.title && <p style={{color: "red"}}>{errors.title.message}</p>}

        <br />
        <label htmlFor="input_content">Chi tiết bài viết: </label>
        <textarea
          id="input_content"
          type="text"
          placeholder="Nhập chi tiết"
          {...register("content", {
            required: "Không được để trống chi tiết bài viết",
          })}
        />
        {errors.content&& <p style={{color: "red"}}>{errors.content.message}</p>}
        <br />

        <button type="submit">Tạo mới</button>
      </form>
      {msg && <h3 style={{color: "green"}}>{msg}</h3>}
      {err && <h3 style={{color: "red"}}>{err}</h3>}
    </div>
  );
}

export default NewBlog;