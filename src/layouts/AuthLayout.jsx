import {Outlet} from "react-router-dom";

function AuthLayout() {
  return (
    <main className="flex-grow">
      <Outlet />
    </main>
  );
}
export default AuthLayout;
