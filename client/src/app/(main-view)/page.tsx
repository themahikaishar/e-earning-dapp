"use client";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export default function HomePage() {
  // TODO: searchParams = { type: "level", id: "1" }
  const { publicKey, connected } = useWallet();

  return (
    <>
      {!connected && <div className="flex">
        <p>Login</p>
        <WalletMultiButton />
      </div>}

      {connected && (
        <div>
          <p>Wallet Connected</p>
          <p>Wallet key: {publicKey?.toBase58()}</p>
        </div>
      )}

    </>
  );
}