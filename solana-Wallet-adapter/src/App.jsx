  import {
    ConnectionProvider,
    WalletProvider,
  } from "@solana/wallet-adapter-react";

  import {
    WalletModalProvider,
    
  } from "@solana/wallet-adapter-react-ui";

  import { PhantomWalletAdapter } from "@solana/wallet-adapter-wallets";
  import { clusterApiUrl } from "@solana/web3.js";

  import "@solana/wallet-adapter-react-ui/styles.css";
  import Header from "../components/Header";
  import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import Home from "../components/Home";
import CreateToken from "../components/CreateToken";
import Footer from "../components/Footer";
import Prism from "../React-bits/Prism/Prism";



export const endpoint = clusterApiUrl("devnet");

  const wallets = [new PhantomWalletAdapter()];

  function App() {
    return (
      <ConnectionProvider endpoint={endpoint}>
        <WalletProvider wallets={wallets} autoConnect>
          <WalletModalProvider>
            
            <Header />

             {/* Full screen Prism canvas background */}
            <div className="fixed inset-0 z-0 bg-black">
              <Prism
                animationType="3d-rotate"
                timeScale={0.5}
                height={2.5}
                baseWidth={4}
                scale={4}
                hueShift={0}
                colorFrequency={0.32}
                noise={0}
                glow={0.5}
              />
            </div>
            <Routes>
              <Route path="/" element={<Home />}/>
              <Route path="/swap" element={<CreateToken />} />
            </Routes>
                <Footer />  

            <Toaster position="bottom-right" reverseOrder={false} />
          </WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
    );
  }

  export default App;
