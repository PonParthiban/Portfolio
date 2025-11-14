import React from "react";
import { motion } from "framer-motion";
import avatar from "../../assets/images/avatar.png"; // Updated relative path

const CharacterCard = () => {
  return motion(
    "div",
    {
      className:
        "bg-[#0e0e1a] text-white p-8 rounded-xl shadow-2xl border-4 border-neon-green max-w-2xl mx-auto font-pixel",
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.5 },
    },
    <>
      {/* Avatar and Info */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start">
        {motion("img", {
          src: avatar,
          alt: "Avatar",
          className: "w-32 h-32 rounded-full border-4 border-neon-blue shadow-lg",
          whileHover: { scale: 1.1 },
          transition: { duration: 0.3 },
        })}
        <div className="sm:ml-8 mt-6 sm:mt-0 text-center sm:text-left">
          <h1 className="text-4xl font-bold">Pon Parthiban A</h1>
          <p className="text-2xl text-neon-green mt-2">CS Student / Developer</p>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-8">
        <p className="text-lg font-bold">Level: 1</p>
        <div className="mt-4">
          <p className="text-sm">XP</p>
          <div className="w-full bg-gray-700 rounded-full h-4">
            {motion("div", {
              className: "bg-neon-green h-4 rounded-full",
              initial: { width: "0%" },
              animate: { width: "30%" },
              transition: { duration: 1.5 },
            })}
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm">HP</p>
          <div className="w-full bg-gray-700 rounded-full h-4">
            <div
              className="bg-neon-red h-4 rounded-full"
              style={{ width: "100%" }}
            ></div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-10 flex flex-col sm:flex-row justify-between gap-4">
        {motion(
          "button",
          {
            onClick: () =>
              document.getElementById("projects").scrollIntoView({ behavior: "smooth" }),
            className:
              "bg-neon-blue text-white px-6 py-3 rounded-lg hover:scale-105 hover:shadow-neon-blue transition-transform",
            whileHover: { scale: 1.1 },
            whileTap: { scale: 0.95 },
          },
          "Start Quest"
        )}
        {motion(
          "a",
          {
            href: "/resume.pdf",
            download: true,
            className:
              "bg-neon-green text-white px-6 py-3 rounded-lg hover:scale-105 hover:shadow-neon-green transition-transform",
            whileHover: { scale: 1.1 },
            whileTap: { scale: 0.95 },
          },
          "Download Save File"
        )}
      </div>
    </>
  );
};

export default CharacterCard;