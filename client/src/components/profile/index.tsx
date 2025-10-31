import { IconType } from "react-icons";

export function ProfileHeading(props: { name: string; bio: string }) {
  return (
    <div className="">
      <CoverImage />

      <div className="-mt-28">
        <ProfileImage />
      </div>

      <ProfileInfo {...props} />
    </div>
  );
}

export function CoverImage() {
  return <div className="aspect-video bg-indigo-900 rounded-md"></div>;
}

export function ProfileImage() {
  return <div className="mx-auto w-36 aspect-square bg-indigo-900 border-2 border-indigo-600 rounded-full shadow-md"></div>;
}

export function ProfileInfo(props: { name: string; bio: string }) {
  return (
    <div className="mt-4 text-center">
      <h3 className="text-2xl font-semibold">{props.name}</h3>

      <p className="mt-2 text-gray-300">{props.bio}</p>
    </div>
  );
}

export function ProfileButton(props: { icon?: IconType; text: string }) {
  return (
    <button className="flex-none h-10 px-6 border-2 border-indigo-600 rounded-md hover:bg-indigo-700">
      <span className="text-sm font-semibold">{props.text}</span>
    </button>
  );
}