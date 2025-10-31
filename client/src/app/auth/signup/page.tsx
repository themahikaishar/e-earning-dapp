import { AuthForm, AuthInputField, AuthInputWallet } from "@/components/auth";

export default function SignUpPage() {
  return (
    <>
      <main className="min-h-screen p-4 grid place-items-center">
        <AuthForm
          title="Sign Up"
          des="Be the part of world's biggest mining project"
          submitText="Sign Up"
          redirectText="Have an account?"
          redirectName="Login"
          redirectHref="/auth/login"
        >
          <AuthInputWallet label="Wallet Address" type="text" id="field-wallet-address" placeholder="0x123456789abcde" required />
          <AuthInputField label="Username" type="text" id="field-username" name="username" placeholder="example user" required />
          <AuthInputField label="Password" type="password" id="field-password" name="password" placeholder="*** *** ***" required />
        </AuthForm>
      </main>
    </>
  );
}

