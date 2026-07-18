import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";

function PublicLayout() {
  return (
    <>
      <Navbar />

      <Outlet />

      {/* Footer will come later */}
    </>
  );
}

export default PublicLayout;