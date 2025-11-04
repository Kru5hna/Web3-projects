// // okay fresh start it is 

// import { endpoint } from '../src/App';
// import { keypairIdentity, Metaplex } from '@metaplex-foundation/js';
// import { useConnection, useWallet } from '@solana/wallet-adapter-react'
// import { Keypair } from '@solana/web3.js';
// import React from 'react'

// const CreateToken = () => {
// // I was chasing the wrong thing the whole time 

//   const {connection} = endpoint;
//   const wallet = Keypair.generate();

//   // metaplex -> platform to create asset, building securely onchain and delivering webscale performance for users
//   const metaplex = Metaplex.make(connection).use(keypairIdentity(wallet)).use(
//     bundlrStorage({
//       address: "https://devnet.bundlr.network",
//       providerUrl: clusterApiUrl("devnet"),
//       timeout: 60000,
//     })
//   )

//   (async ()  => {
//     const mintAddr = "";

//     const {nft} = metaplex.nft().create({
//       uri: "https://arweave.net/",
//       name: "KIRAT",
//       symbol: "KIR",
//       sellerFreeBasicsPoints: 100,
//       mintAddress: mintAddr,
//     }
//     );

//       console.log("NFT Metadata Created:", nft.address.toBase58());

//   })


   
// }

// export default CreateToken