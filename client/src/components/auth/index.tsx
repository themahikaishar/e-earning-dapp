interface IAuthFormProps {
  title: string;
  des: string;
  submitText: string;
  redirectText: string;
  redirectName: string;
  redirectHref: string;
  children: React.ReactNode;
}

export function AuthForm(props: IAuthFormProps) {
  return (
    <form className="max-w-sm w-full mx-auto px-6 py-6 flex flex-col gap-6 bg-indigo-900 rounded-md">
      <h3 className="font-semibold text-3xl text-center">{props.title}</h3>
      <p className="-mt-2 text-sm text-center text-gray-300">{props.des}</p>

      {props.children}

      <button className="h-12 px-4 flex items-center justify-center bg-indigo-600 rounded-md hover:bg-indigo-500" type="submit">
        <span className="text-sm font-semibold">{props.submitText}</span>
      </button>

      <hr className="mx-auto w-full border border-indigo-600 rounded-md" />

      {/* FormRedirect */}
      <p className="text-sm text-center text-gray-300">
        <span className="">{props.redirectText} </span>
        <a className="font-semibold text-indigo-600 hover:text-indigo-400" href={props.redirectHref}>
          {props.redirectName}
        </a>
      </p>
    </form>
  );
}

interface IAuthInputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

export const styles = {
  wrapper: "",
  label: "text-sm font-semibold text-gray-300",
  inputContainer: "mt-2 h-12 px-2 flex items-center border-2 border-indigo-600 rounded-md focus-within:border-indigo-400",
  input: "w-full px-2 bg-transparent border-none outline-none",
  button: "flex-none h-8 px-3 flex items-center justify-center bg-indigo-600 rounded-md hover:bg-indigo-500",
  buttonText: "text-xs font-semibold",
};

export function AuthInputField({ label, id, ...props }: IAuthInputFieldProps) {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>

      <div className={styles.inputContainer}>
        <input className={styles.input} id={id} {...props} />
      </div>
    </div>
  );
}

export function AuthInputWallet({ label, id, ...props }: IAuthInputFieldProps) {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>

      <div className={styles.inputContainer}>
        <input className={styles.input} id={id} {...props} />

        <button className={styles.button} type="button">
          <span className={styles.buttonText}>{"Connect Wallet"}</span>
        </button>
      </div>
    </div>
  );
}
