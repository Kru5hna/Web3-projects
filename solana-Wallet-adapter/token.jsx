import { useState } from "react";
import { 
  createMint, 
  getOrCreateAssociatedTokenAccount, 
  mintTo,
  TOKEN_PROGRAM_ID 
} from "@solana/spl-token";
import { 
  PublicKey, 
  Transaction, 
  Keypair 
} from "@solana/web3.js";
import { 
  createCreateMetadataAccountV3Instruction,
  PROGRAM_ID as TOKEN_METADATA_PROGRAM_ID 
} from "@metaplex-foundation/mpl-token-metadata";
import { toast } from "react-hot-toast"; // or your toast library

const CreateToken = ({ connection, wallet }) => {
  const [tokenName, setTokenName] = useState("");
  const [tokenSymbol, setTokenSymbol] = useState("");
  const [tokenImg, setTokenImg] = useState("");
  const [initialSupply, setInitialSupply] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreateToken = async () => {
    // Check if wallet is connected
    if (!wallet.connected || !wallet.publicKey) {
      return toast.error("Please connect your wallet first");
    }

    // Validate inputs
    if (!tokenName || !tokenSymbol || !initialSupply) {
      return toast.error("Please fill in all required fields");
    }

    try {
      setLoading(true);
      
      // Create a keypair for the payer (or use wallet as payer)
      const payer = wallet; // assuming wallet can act as payer

      // Step 1: Create Mint Account
      const mint = await createMint(
        connection,
        payer,              // payer - wallet object that can sign
        wallet.publicKey,   // mint authority
        wallet.publicKey,   // freeze authority (optional, can be null)
        9                   // decimals
      );

      console.log("Mint created:", mint.toBase58());

      // Step 2: Create Associated Token Account for the wallet
      const tokenAccount = await getOrCreateAssociatedTokenAccount(
        connection,
        payer,              // payer
        mint,               // mint
        wallet.publicKey    // owner
      );

      console.log("Token account created:", tokenAccount.address.toBase58());

      // Step 3: Mint initial supply to the token account
      const mintAmount = BigInt(initialSupply) * BigInt(10 ** 9); // Convert to smallest unit
      
      await mintTo(
        connection,
        payer,                    // payer
        mint,                     // mint
        tokenAccount.address,     // destination
        wallet.publicKey,         // authority (mint authority)
        mintAmount               // amount
      );

      console.log("Tokens minted:", initialSupply);

      // Step 4: Create Metadata Account
      const [metadataPDA] = PublicKey.findProgramAddressSync(
        [
          Buffer.from("metadata"),
          TOKEN_METADATA_PROGRAM_ID.toBuffer(),
          mint.toBuffer(),
        ],
        TOKEN_METADATA_PROGRAM_ID
      );

      const metadataData = {
        name: tokenName,
        symbol: tokenSymbol,
        uri: tokenImg || "", // Use provided image URL or empty string
        sellerFeeBasisPoints: 0,
        creators: null,
        collection: null,
        uses: null,
      };

      // Create the metadata instruction
      const createMetadataInstruction = createCreateMetadataAccountV3Instruction(
        {
          metadata: metadataPDA,
          mint: mint,
          mintAuthority: wallet.publicKey,
          payer: wallet.publicKey,
          updateAuthority: wallet.publicKey,
        },
        {
          createMetadataAccountArgsV3: {
            data: metadataData,
            isMutable: true,
            collectionDetails: null,
          },
        }
      );

      // Create and send transaction
      const transaction = new Transaction().add(createMetadataInstruction);
      
      const signature = await wallet.sendTransaction(transaction, connection);
      
      // Wait for confirmation
      await connection.confirmTransaction(signature, 'confirmed');

      toast.success(`Token Created Successfully!\nMint: ${mint.toBase58()}`);
      
      // Clear form
      setTokenName("");
      setTokenSymbol("");
      setTokenImg("");
      setInitialSupply("");

    } catch (error) {
      console.error("Error creating token:", error);
      toast.error(`Error creating token: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

   return (
    <>
      <h2 className="text-6xl text-white text-center font-extrabold tracking-wider mb-16 drop-shadow-lg">
        Solana Token Launchpad
      </h2>
      <div className="flex items-center justify-center mt-20 mb-10 z-10">
        <div className="bg-gradient-to-br from-gray-800 to-black p-8 rounded-2xl shadow-2xl w-full max-w-md border border-blue-600">
          <input
            type="text"
            placeholder="Token Name"
            value={tokenName}
            onChange={(e) => setTokenName(e.target.value)}
            className="text-white w-full mb-4 px-4 py-2 bg-gray-900 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="text"
            placeholder="Token Symbol"
            value={tokenSymbol}
            onChange={(e) => setTokenSymbol(e.target.value)}
            className="text-white w-full mb-4 px-4 py-2 bg-gray-900 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="text"
            placeholder="Image URL"
            value={tokenImg}
            onChange={(e) => setTokenImg(e.target.value)}
            className="text-white w-full mb-4 px-4 py-2 bg-gray-900 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="number"
            placeholder="Initial Supply"
            value={initialSupply}
            onChange={(e) => setInitialSupply(e.target.value)}
            className="text-white w-full mb-6 px-4 py-2 bg-gray-900 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <button
            onClick={handleCreateToken}
            disabled={loading || !wallet.connected}
            className={`w-full font-semibold py-2 px-4 rounded-lg transition duration-300 ${
              loading || !wallet.connected
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-blue-600 hover:bg-purple-700 cursor-pointer"
            } text-white`}
          >
            {loading ? "Creating Token..." : "Create Token"}
          </button>
        </div>
      </div>
    </>
  
  )
};

export default CreateToken;


// ------------------------------------------------------------------------------------

// const CreateToken = ({ onTokenCreate }) => {
//   const [amount, setAmount] = useState("");
//   const { connection } = useConnection();
//   const wallet = useWallet();

//   async function handleCreateToken() {
//     const mintKeypair = Keypair.generate();
//     const lamports = await getMinimumBalanceForRentExemptMint(connection);

//     const transaction = new Transaction().add(
//       SystemProgram.createAccount({
//         fromPubkey: wallet.publicKey,
//         newAccountPubkey: mintKeypair.publicKey,
//         space: MINT_SIZE,
//         lamports,
//         programId: TOKEN_PROGRAM_ID,
//       }),
//       createInitializeMint2Instruction(
//         mintKeypair.publicKey,
//         9,
//         wallet.publicKey,
//         wallet.publicKey,
//         TOKEN_PROGRAM_ID
//       )
//     );

//     transaction.feePayer = wallet.publicKey;
//     transaction.recentBlockhash = (
//       await connection.getLatestBlockhash()
//     ).blockhash;
//     transaction.partialSign(mintKeypair);

//     await wallet.sendTransaction(transaction, connection);
//     console.log(`Token mint created at ${mintKeypair.publicKey.toBase58()}`);
//     toast.success(`Token mint created at ${mintKeypair.publicKey.toBase58()}`);
//     onTokenCreate(mintKeypair.publicKey);
//   }

// return (
//     <>
//       <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-28">
//         <h2 className="text-6xl text-center font-extrabold tracking-wider mb-16 drop-shadow-lg text-white">
//           Solana Token Launchpad
//         </h2>

//         <div
//           className="bg-gradient-to-br from-gray-900/80 to-black/70
//                       backdrop-blur-xl p-10 rounded-2xl shadow-2xl
//                       w-full max-w-lg border border-purple-700
//                       hover:border-purple-500 transition-all"
//         >
//           <div className="space-y-5">
//             <input
//               type="text"
//               placeholder="Token Name"
//               value={tokenName}
//               onChange={(e) => setTokenName(e.target.value)}
//               className="w-full px-4 py-3 rounded-lg bg-gray-800/70 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
//             />
//             <input
//               type="text"
//               placeholder="Token Symbol"
//               value={tokenSymbol}
//               onChange={(e) => setTokenSymbol(e.target.value)}
//               className="w-full px-4 py-3 rounded-lg bg-gray-800/70 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
//             />
//             <input
//               type="text"
//               placeholder="Image URL"
//               value={tokenImg}
//               onChange={(e) => setTokenImg(e.target.value)}
//               className="w-full px-4 py-3 rounded-lg bg-gray-800/70 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
//             />

//             <input
//               type="number"
//               min="0"
//               placeholder="Initial Supply"
//               className="w-full px-4 py-3 rounded-lg bg-gray-800/70 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
//               value={initialSupply}
//               onChange={(e) => {
//                 const value = e.target.value;
//                 if (value === "" || parseFloat(value) >= 0) {
//                   setInitialSupply(value);
//                 }
//               }}
//             />
//           </div>

//           <button
//             onClick={handleCreateToken}
//             className="mt-8 w-full py-3 rounded-lg font-semibold text-lg tracking-wide
//                      text-white bg-gradient-to-r from-indigo-600 via-purple-700 to-pink-600
//                      hover:scale-105 hover:shadow-lg transition-all duration-300"
//           >
//             Create Token
//           </button>
//         </div>
//       </div>
//     </>
//   );


// }