import { BiCopy, BiUserCircle } from "react-icons/bi";
import { Avater } from "../ui";

export function YourInviteCode(props: { refferCode: string }) {
  return (
    <div className="px-4 py-6 bg-indigo-900 rounded-md shadow-md">
      <h2 className="text-2xl font-semibold text-center">Your Invite Code</h2>

      <div className="mt-4 flex items-center gap-4 border-2 border-indigo-600 rounded-md">
        <div className="flex-none h-12 px-4 grid place-items-center border-r-2 border-indigo-600">
          <BiUserCircle className="text-2xl" />
        </div>

        <p className="w-full ">{props.refferCode}</p>

        <button className="mr-2 flex-none h-8 aspect-square grid place-items-center bg-indigo-600 rounded-md hover:bg-indigo-500">
          <BiCopy />
        </button>
      </div>
    </div>
  );
}

export function FriendList() {
  const friends = [
    { id: "01", name: "Mahi Kaishar", img: "/" },
    { id: "02", name: "AAAAAAA", img: "/" },
    { id: "03", name: "BBBBBBB", img: "/" },
  ];

  return (
    <div className="">
      <h2 className="font-semibold">My Friends</h2>

      <div className="mt-6 flex flex-col gap-2">
        {friends.map((item) => (
          <FriendItem {...item} key={item.id} />
        ))}
      </div>
    </div>
  );
}

export function FriendItem(props: { id: string; name: string; img: string }) {
  return (
    <div className="px-4 py-2 flex items-center gap-4 bg-indigo-900 hover:bg-indigo-800 rounded-md cursor-pointer">
      <Avater src={props.img} />

      <div className="">
        <h3 className="font-semibold">{props.name}</h3>
        <p className="text-sm text-gray-300">{props.id}</p>
      </div>
    </div>
  );
}
