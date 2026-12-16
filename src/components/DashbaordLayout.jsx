import { Outlet, useNavigate } from "react-router";

export default function DashboardLayout() {
  const navigate = useNavigate();
  function handleClick(path) {
    navigate(path, { replace: true });
  }
  return (
    <div>
      <div className="flex flex-col justify-start gap-3 p-4 fixed top-1/2 -translate-y-1/2 right-10 h-[90vh] w-96 items-center bg-amber-50 border-2 border-amber-200">
        <p className="cursor-pointer" onClick={() => handleClick("profile")}>
          اطلاعات
        </p>
        <p onClick={() => handleClick("setting")}>تنظیمات</p>
      </div>
      <main className="pr-[440px] pt-12"><Outlet/></main>
    </div>
  );
}
