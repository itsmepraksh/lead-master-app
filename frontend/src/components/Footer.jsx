import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
  <footer className="bg-zinc-900 text-zinc-300 py-8">
  <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
 
    <p className="text-lg font-semibold text-white">
      Hey 👋, I’m <span className="text-blue-400">Prakash Samanta</span>
    </p>
    <p>
      This project was built as part of an{" "}
      <span className="text-green-400">assessment</span> for{" "}
      <span className="text-white font-medium">
        LeadMasters AI Tech Solutions Pvt. Ltd.
      </span>
    </p>
    <p>
      I love creating apps that solve real problems 🚀   and maybe this exam
      portal is just the beginning.
    </p>
 
    <p className="italic text-zinc-400">
      Want to know where this journey takes me next? 👀
    </p>
 
    <div className="flex justify-center gap-6 text-sm font-medium">
      <Link
        to="https://github.com/itsmepraksh"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-white hover:scale-[1.1] transition cursor-pointer "
      >
         GitHub
      </Link>
      <Link
        to="https://linkedin.com/in/itsmepraksh"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-white hover:scale-[1.1] transition cursor-pointer "
      >
         LinkedIn
      </Link>
      <Link
        to="https://twitter.com/your-twitter-id"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-white hover:scale-[1.1] transition cursor-pointer "
      >
         Twitter
      </Link>
    </div>
 
    <p className="text-xs text-zinc-500 mt-4">
      ⚡ Built with React.js, TailwindCSS, Node.js, Express.js & MongoDB.
    </p>
  </div>
</footer>



  );
};

export default Footer;
