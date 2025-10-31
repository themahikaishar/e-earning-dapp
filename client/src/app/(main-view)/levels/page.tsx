import { BiMoney, } from "react-icons/bi";

import { IconType } from "react-icons";
import Link from "next/link";

export default function HomePage() {
  return (
    <>


      <main className="grid md:grid-cols-4">
        <div className="hidden md:flex"></div>

        <div className="col-span-2 p-4 flex flex-col gap-8">
          {LEVELS.map(group => (
            <div className="">
              <h3 className="font-semibold mb-4">{group.name}</h3>

              <div className="grid grid-cols-2 gap-4">
                {group.levels.map((level) => (
                  <LevelItem {...level} group_id={group.id} key={level.id} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:flex"></div>
      </main>
    </>
  );
}

export const LEVELS = [
  {
    id: 1,
    name: "Level One",
    levels: [
      { id: 1, name: "Sliver", icon: BiMoney, priceInUsdt: "6" },
      { id: 2, name: "Golden", icon: BiMoney, priceInUsdt: "10" },
    ]
  },
  {
    id: 2,
    name: "Level Two",
    levels: [
      { id: 3, name: "Pathinam", icon: BiMoney, priceInUsdt: "14" },
      { id: 4, name: "Dimond", icon: BiMoney, priceInUsdt: "18" },
    ]
  },];

interface ILevelItemProps {
  id: number;
  name: string;
  icon: IconType;
  priceInUsdt: string;
  group_id: number;
}

export function LevelItem(props: ILevelItemProps) {
  return (
    <div className="px-4 py-6 flex flex-col items-center gap-4 bg-indigo-900 hover:bg-indigo-800 rounded-md cursor-pointer">
      <div className="h-20 aspect-square bg-indigo-700 rounded-full"></div>

      <div className="text-center">
        <h3 className="font-semibold">{props.name}</h3>

        <div className="mt-2 flex items-center gap-2">
          <BiMoney />
          <span className="text-xs text-gray-300">{props.priceInUsdt} USDT</span>
        </div>

        <div className="mt-4">
          <Link className="px-4 py-2 flex items-center justify-center gap-2 bg-indigo-700 font-semibold text-sm hover:bg-indigo-900" href={`/purchases?type=levelup&group_id=${props.group_id}&level_id=${props.id}`}>Buy Now</Link>
        </div>
      </div>
    </div>
  );
}

// import FriendsPage from "./friends";

// export default FriendsPage;
