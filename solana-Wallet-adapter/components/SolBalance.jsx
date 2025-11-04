import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { PublicKey } from '@solana/web3.js';
import { connected } from 'process';
import React, { useEffect, useState } from 'react'

const SolBalance = () => {
   const {connection} = useConnection();
   const {publicKey, connected} = useWallet();
   const [balance, setBalance] = useState(null);

   useEffect(() => {
      const fetchBalance = async () => {
         if(connected && publicKey) {
            const lamports = await connection.getBalance(new PublicKey(publicKey));
            setBalance(lamports / 1e9);
         } else {
          setBalance(null);
         }
      }
      fetchBalance();
   }, [connected, publicKey, connection])

  return (
  <div className="flex items-center justify-between gap-4 text-white text-lg px-6 py-4 rounded-xl shadow-lg bg-gradient-to-r from-indigo-700 via-purple-800 to-purple-900 border border-purple-600">
    <div>
      {connected  && balance !== null ? (
        <p className="font-bold text-white drop-shadow-sm">
           Balance: <span className="font-semibold">{balance.toFixed(4)} SOL</span>
        </p>
      ) : (
        <p className=" tracking-wider font-medium">
          Connect your wallet to see balance
        </p>
      )}
    </div>
  </div>
);

}

export default SolBalance