import React from "react";

import SolBalance from "../components/SolBalance";
import SendTransaction from "../components/SendTransaction";
import AirdropButton from "../components/AirdropButton";
import { Button } from "../src/components/ui/button";
import TiltedCard from "../React-Bits/TiltedCard/TiltedCard";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <div className="min-h-screen flex items-center justify-center text-white px-4 relative z-10">
        <div className="absolute inset-0 "></div>

        <div className="relative rounded-xl shadow-2xl w-full p-10 ">
          <div className="flex flex-col items-center space-y-4 mb-6 mt-15">
            <AirdropButton />
            <SolBalance />
          </div>

          <SendTransaction />

          <div className="flex flex-col items-center mt-10 space-y-6">
            <a
              href="https://crypto.com/nft/collection/5855701d43bc9a7fea90bd254ebd4b6e?lang=en"
              target="_blank"
              rel="noopener noreferrer"
            >
              <TiltedCard
                imageSrc="your-image.png"
                captionText="Dark Lion - DKN"
                containerHeight="300px"
                containerWidth="300px"
                imageHeight="300px"
                imageWidth="300px"
                rotateAmplitude={12}
                scaleOnHover={1.2}
                showMobileWarning={false}
                showTooltip={true}
                displayOverlayContent={true}
              />
            </a>

            <Link to="/mint">
              <Button
                variant="outline"
                className="tracking-wider font-medium text-white text-base px-6 py-4 rounded-xl shadow-lg bg-gradient-to-r from-indigo-700 via-purple-800 to-purple-900 border border-purple-600 cursor-pointer hover:text-white hover:scale-110 transition-transform"
              >
                Mint Your Own Token ➜ 🤯
              </Button>
            </Link>
          </div>

          {/* <CreateToken /> */}
        </div>
      </div>
    </div>
  );
};

export default Home;
