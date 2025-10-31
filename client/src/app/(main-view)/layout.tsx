import { Header } from "@/components/common";

export default function MainViewLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />

      {children}
    </>
  );
}
