import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import {
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";
import React, { useState } from "react";
import toast from "react-hot-toast";

const SendTransaction = () => {
  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();

  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!publicKey || !recipient || !amount) {
      toast.error("Please fill All the fields");
      return;
    }
    // if (isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
    //   toast.error("Enter a valid amount greater than 0");
    //   return;
    // }

    try {
      setLoading(true);

      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: new PublicKey(recipient),
          lamports: parseFloat(amount) * LAMPORTS_PER_SOL,
        })
      );

      transaction.feePayer = publicKey;

      const { blockhash, lastValidBlockHeight } =
        await connection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;

      // console.log("------------>")
      const signature = await sendTransaction(transaction, connection);
      // console.log("Here is the problem...")

      await connection.confirmTransaction(
        signature,
        blockhash,
        lastValidBlockHeight,
        "processed"
      );
      toast.success(`Sent ${amount} SOL! `);

      setRecipient("");
      setAmount("");
    } catch (err) {
      toast.error(`Transaction failed : ${err.message || ""}`);
      console.error("Transaction Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center mt-10">
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-8 rounded-xl shadow-xl w-full max-w-md border border-gray-700">
        <h2 className="text-2xl font-bold mb-5 text-center text-purple-300">
          {" "}
          Send SOL
        </h2>

        <input
          type="text"
          placeholder="Recipient Wallet Address"
          className="w-full p-3 mb-4 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
        />
        <input
          type="number"
          min="0"
          placeholder="Amount (SOL)"
          className="w-full p-3 mb-4 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
          value={amount}
          onChange={(e) => {
            const value = e.target.value;
            if (value === "" || parseFloat(value) >= 0) {
              setAmount(value);
            }
          }}
        />
        <button
          onClick={handleSend}
          className={`bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg w-full font-semibold cursor-pointer 
        ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
          disabled={loading}
        >
          {loading ? " Sending..." : " Send"}
        </button>
      </div>
    </div>
  );
};

export default SendTransaction;
