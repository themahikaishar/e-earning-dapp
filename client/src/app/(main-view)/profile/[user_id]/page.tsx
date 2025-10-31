
import { ProfileButton, ProfileHeading } from "@/components/profile";

export default function ProfilePage() {
  return (
    <>
      

      <main className="grid md:grid-cols-4">
        <div className="hidden md:flex"></div>

        <div className="col-span-2 p-4 flex flex-col gap-8">
          <ProfileHeading name="Md Mahi Kaishar" bio="New flow crypto minner." />

          {/* Actions */}
          <div className="flex items-center justify-center gap-4">
            <ProfileButton text="Edit Profile" />
            <ProfileButton text="Share" />
          </div>

          <hr className="mx-auto w-full border-2 border-indigo-900 rounded-md" />
        </div>

        <div className="hidden md:flex"></div>
      </main>
    </>
  );
}
