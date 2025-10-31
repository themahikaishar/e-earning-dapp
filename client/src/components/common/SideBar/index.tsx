import { BiHome } from "react-icons/bi";

export function SideBar() {
  return (
    <div className="bg-white/20 border-r-2 border-white/10">
      {/* user info */}
      <div className="px-4 py-2 flex items-center gap-4">
        <div className="h-10 aspect-square bg-white/10"></div>

        <div className="">
          <h3 className="text-sm font-semibold">Md Mahi Kaishar</h3>
          <span className="text-xs font-semibold text-white/50">@mdmahikaishar</span>
        </div>
      </div>

      {/*  */}
      <div className="mt-4">
        {[{ name: "Home", href: "/ " }].map((item) => (
          <a className="px-4 py-2 flex items-center gap-4 hover:bg-white/10" href={item.href}>
            <BiHome className="text-lg" />
            <span className="">{item.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function SideBarToggler() {
  return <div className=""></div>;
}

export function SideBarTogglerInput() {
  return <div className=""></div>;
}