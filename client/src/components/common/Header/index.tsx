import { BiInfoCircle, BiSearch } from "react-icons/bi";
import { APP_NAME, HEADER_MENUS } from "../../../constances";

export default function Header() {
  return (
    <>
      <header className="sticky top-0 h-16 px-4 grid grid-cols-4 gap-8 bg-indigo-950 border-b-2 border-indigo-800">
        {/* HeaderLeft */}
        <div className="col-span-4 md:col-span-1 flex items-center justify-between gap-4">
          <a className="font-semibold text-xl" href="/">{APP_NAME}</a>

          <SearchBar />
        </div>

        {/* HeaderCenter */}
        <div
          className={`fixed left-0 right-0 bottom-0 w-full py-1 flex items-center justify-center border-t-2 border-indigo-800 ${"md:relative md:left-auto md:right-auto md:bottom-auto md:w-auto md:col-span-2 md:py-0 md:border-t-0"}`}
        >
          <Menus />
        </div>

        {/* HeaderRight */}
        <div className="hidden md:flex items-center justify-end">
          <a className="h-10 aspect-square grid place-items-center rounded-full hover:bg-white/10" href="/infos">
            <BiInfoCircle />
          </a>
        </div>
      </header>
    </>
  );
}

export function Menus() {
  return (
    <div className="max-w-md w-full h-12 grid grid-cols-5">
      {HEADER_MENUS.map((item) => (
        <a className="flex flex-col sm:flex-row items-center justify-center sm:gap-2 rounded-md hover:bg-indigo-800" href={item.href} key={item.name}>
          <item.icon className="text-2xl" />
          <span className="text-xs font-semibold text-gray-300">{item.name}</span>
        </a>
      ))}
    </div>
  );
}

export function SearchBar() {
  // TODO: onClick(): toggleShowState
  // TODO: onShow ? absolute : relative

  return (
    <form className="h-10 px-4 flex items-center gap-4 bg-white/10 rounded-lg cursor-pointer hover:bg-white/20">
      <BiSearch />
      {/* <input className="w-full bg-transparent outline-none" type="text" placeholder="Type here to search..." /> */}
      <button type="submit" hidden></button>
    </form>
  );
}
