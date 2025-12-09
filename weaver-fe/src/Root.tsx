import { Nav } from "../src/components/Nav";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="h-full">
      <Nav />
      <div className="p-10 pt-[100px] min-h-[calc(100vh)] bg-primary">
        <Outlet />
      </div>
    </div>
  );
}

export default function Root() {
  return <Layout />;
}
