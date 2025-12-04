import { signIn, signOut } from "@/lib/auth";

export function SignIn({ provider, ...props }: { provider?: string } & React.ComponentPropsWithRef<"button">) {
  return (
    <form
      action={async () => {
        "use server";
        await signIn(provider);
      }}
    >
      <button {...props}>Zaloguj się z GitHub</button>
    </form>
  );
}

export function SignOut(props: React.ComponentPropsWithRef<"button">) {
  return (
    <form
      action={async () => {
        "use server";
        await signOut();
      }}
      className="w-full"
    >
      <button {...props}>
        Wyloguj się
      </button>
    </form>
  );
}