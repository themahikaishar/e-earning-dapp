import {} from "react-icons/bi";

import { YourInviteCode, FriendList } from "@/components/friends";

export default function FriendsPage() {
  return (
    <>
      

      <main className="grid md:grid-cols-4">
        <div className="hidden md:flex"></div>

        <div className="col-span-2 p-4 flex flex-col gap-8">
          <YourInviteCode refferCode="01740234540" />

          <hr className="mx-auto w-full border border-indigo-800 rounded-md" />

          <FriendList />
        </div>

        <div className="hidden md:flex"></div>
      </main>
    </>
  );
}
