import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

function BlogDetail() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    setLoading(true);
    setErr("");
    async function callApi() {
      try {
        const x = await fetch(`http://localhost:8080/api/post/${slug}`);
        const res = await x.json();
        if (!x.ok) {
          throw new Error(res.message);
        }
        setBlog(res);
        setLoading(false);
      } catch (error) {
        setErr(error.message);
        setLoading(false);
      }
    }
    callApi();
  }, [slug]);

  if (loading) return <div>Loading...</div>;
  if (err) return <div style={{ color: "red" }}>{err}</div>;
  if (!blog) return null;

  return (
    <div>
      <h2>{blog.title}</h2>
      <p>{blog.content}</p>
    </div>
  );
}

export default BlogDetail;
