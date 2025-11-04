import { Button } from "../src/components/ui/button";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import React, { useState } from "react";
import toast from "react-hot-toast";

const AirdropButton = () => {
  const { connection } = useConnection();
  const { publicKey } = useWallet();
  const [loading, setLoading] = useState(false);

  const handleAirdrop = async () => {
    if (!publicKey) {
      // alert("Connect Your Wallet First!");
      toast.error("Connect Your Wallet First!");
      return;
    }
    setLoading(true);

    try {
      const signature = await connection.requestAirdrop(
        publicKey,
        LAMPORTS_PER_SOL
      );
      await connection.confirmTransaction(signature, "confirmed");
      // alert(" Airdrop successful: 1 SOL added!");
      toast.success(" Airdrop successful!");
    } catch (error) {
      console.error(error);
      // alert(" Airdrop failed!");
      toast.error(" Airdrop failed!");
    }
    setLoading(false);
  };

  return (
    <div>
      <h2 className="text-6xl text-center font-extrabold tracking-wider mb-16 drop-shadow-lg">
        Welcome to the Solana Faucet!
      </h2>
      <div className="flex items-center justify-center">
        <Button
          variant="outline"
          onClick={handleAirdrop}
          className="text-base tracking-wider text-gray-300 bg-black font-bold rounded-xl shadow-xl hover:text-black hover:bg-gray-300  hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer p-5 "
        >
          {loading ? "Requesting Airdrop..." : "Get a Free SOL"}
        </Button>
      </div>
    </div>
  );
};

export default AirdropButton;
