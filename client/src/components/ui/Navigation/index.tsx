import { BiArrowBack } from "react-icons/bi";

interface INavigationProps {
  name?: string;
  navigate?: string;
  left?: () => React.ReactNode;
  right?: () => React.ReactNode;
  center?: () => React.ReactNode;
}

export default function Navigation(props: INavigationProps) {
  return (
    <>
      {/* <SideBarTogglerInput /> */}

      <header className="px-2 h-16 flex items-center gap-4 bg-white/10 border-b-4 border-gray-900">
        <div className="flex-none flex items-center">
          {props.left ? (
            <props.left />
          ) : (
            <a className="h-10 aspect-square grid place-items-center rounded-full hover:bg-white/10" href={props.navigate}>
              <BiArrowBack />
            </a>
          )}
        </div>

        <div className="flex-grow flex items-center">{props.center ? <props.center /> : <h2 className="font-semibold">{props.name}</h2>}</div>

        <div className="flex-none flex items-center justify-end">{props.right ? <props.right /> : null}</div>
      </header>
    </>
  );
}
