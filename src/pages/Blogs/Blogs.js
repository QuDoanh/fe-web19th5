import React, { useEffect, useState } from "react";
import { Link } from "react-router";

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    setLoading(true);
    setErr("");
    async function callApi() {
      try {
        const x = await fetch("http://localhost:8080/api/post");
        const res = await x.json();
        if (!x.ok) {
          throw new Error(res.message);
        }
        console.log(res);
        setBlogs(res);
        setLoading(false);
      } catch (error) {
        setErr(error.message);
      }
    }
    callApi();
  }, []);
  return(
    <div>
      {loading ? (<div>Loading...</div>) : (
        err ? (<div style={{color: "red"}}> {err} </div>): (
          blogs.map((item)=>(
            <div>
              <Link to={`/blogs/${item.slug}`} id={item.slug}>{item.title}</Link>
            </div>
          ))
        )
      )}
    </div>
  );
}

export default Blogs;
