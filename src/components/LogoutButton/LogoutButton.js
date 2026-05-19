import { useNavigate } from "react-router";

function LogoutButton({ setUser }) {
  const navigate = useNavigate();

  function handleLogout() {
    setUser(null);
    navigate("/login");
  }

  return <button onClick={handleLogout}>Đăng xuất</button>;
}

export default LogoutButton;
