import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { useWallet } from "@solana/wallet-adapter-react";

const Header = () => {
  // const { connected, publicKey } = useWallet();

  return (
    <header
      className="w-full fixed top-0 z-50 px-12 py-4 flex justify-between items-center 
  "
    >
      <a href="/" className="text-2xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
        Token.io
      </a>

      <nav className="hidden md:flex space-x-10 text-white text-sm font-medium items-center">
        <a href="/" className="hover:text-purple-300 transition duration-300">
          Home
        </a>
        <a
          href="/launch"
          className="hover:text-purple-300 transition duration-300"
        >
          Launch
        </a>
        <a
          href="/docs"
          className="hover:text-purple-300 transition duration-300"
        >
          Docs
        </a>
      </nav>

      <div>
        <WalletMultiButton className="!bg-purple-600 hover:!bg-purple-700 !text-white !rounded-lg !px-5 !py-2 !text-sm shadow-md transition duration-300" />
      </div>
    </header>
  );
};

export default Header;
