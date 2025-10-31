import { BiGlobe, BiBarChart, BiMoneyWithdraw, BiInfoCircle, BiLogOut } from "react-icons/bi";
import { GiBigGear } from "react-icons/gi";
import { Avater } from "../ui";

export const MENU_ITEMS = [
  { name: "Discover", icon: BiGlobe, href: "/discover" },
  { name: "Levels", icon: BiBarChart, href: "/levels" },
  { name: "Withdraw", icon: BiMoneyWithdraw, href: "/withdraw" },
  { name: "Terms & Policy", icon: BiInfoCircle, href: "/terms-and-policy" },
  { name: "Settings", icon: GiBigGear, href: "/settings" },
  { name: "Log Out", icon: BiLogOut, href: "/auth/logout" },
];

// import FriendsPage from "./friends";

// export default FriendsPage;

export function ProfileItem() {
  return (
    <div className="px-4 py-2 flex items-center gap-4 bg-indigo-900 hover:bg-indigo-800 rounded-md cursor-pointer">
      <Avater src={""} />

      <div className="">
        <h3 className="font-semibold">{"Md Mahi Kaishar"}</h3>
        <p className="text-sm text-gray-300">{"props.id"}</p>
      </div>
    </div>
  );
}
