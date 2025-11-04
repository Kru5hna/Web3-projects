import React from "react";
import { Heart, Mail, Github, Linkedin } from 'lucide-react';


const Footer = () => (
  <footer className="relative z-10 bg-black/30 backdrop-blur-md text-white py-12 mt-20 border-t border-white/10">
    <div className="max-w-6xl mx-auto px-36">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-36 ">
        {/* Contact Section */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-purple-300">Contact</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-gray-300 hover:text-purple-400 transition-colors cursor-pointer">
              <Mail size={18} />
              <span>krishraut2103@gmail.com</span>
            </div>
            <div className="text-gray-300 items-center">
              <p>Have questions? We'd love to hear from you.</p>
            </div>
          </div>
        </div>

    

        {/* Social Links */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-purple-300">Follow Us</h3>
          <div className="flex gap-4">
            <div className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors cursor-pointer backdrop-blur-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 640 640" fill="currentColor">
                <path d="M453.2 112L523.8 112L369.6 288.2L551 528L409 528L297.7 382.6L170.5 528L99.8 528L264.7 339.5L90.8 112L236.4 112L336.9 244.9L453.2 112zM428.4 485.8L467.5 485.8L215.1 152L173.1 152L428.4 485.8z"/>
              </svg>

            </div>
            <div className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors cursor-pointer backdrop-blur-sm">
              <Github size={20} />
            </div>
            <div className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors cursor-pointer backdrop-blur-sm">
              <Linkedin size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/10 mt-8 pt-8 text-center">
        <div className="flex items-center justify-center gap-2 text-gray-300">
          <span>Made with</span>
          <Heart
            size={16}
            className="text-red-500 fill-current animate-pulse"
          />
          <span>by</span>
          <span className="font-semibold text-purple-300">Krushna</span>
        </div>
        
      </div>
    </div>
  </footer>
);

export default Footer;
