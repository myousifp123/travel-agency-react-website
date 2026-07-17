import { Outlet } from "react-router-dom";

function PublicLayout() {
  return (
    <>
      {/* Navbar will go here */}

      <Outlet />

      {/* Footer will go here */}
    </>
  );
}

export default PublicLayout;