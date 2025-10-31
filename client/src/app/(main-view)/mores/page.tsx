import { MENU_ITEMS, ProfileItem } from "@/components/menus";
import Link from "next/link";


export default function MenusPage() {
  return (
    <>
      

      <main className="grid md:grid-cols-4">
        <div className="hidden md:flex"></div>

        <div className="col-span-2 p-4 flex flex-col gap-8">
          <ProfileItem />

          <div className="flex flex-col gap-2">
            {MENU_ITEMS.map((item) => (
              <Link className="px-4 py-2 flex items-center gap-4 bg-indigo-900 hover:bg-indigo-800 rounded-md cursor-pointer" href={item.href} key={item.name}>
                <item.icon />

                <div className="">
                  <h3 className="font-semibold">{item.name}</h3>
                </div>
              </Link>
            ))}{" "}
          </div>
        </div>

        <div className="hidden md:flex"></div>
      </main>
    </>
  );
}

