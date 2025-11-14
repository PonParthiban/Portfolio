import React from "react";

const SaveGame = () => {
  return (
    <div className="bg-[#0e0e1a] p-6 rounded-lg shadow-lg border-2 border-neon-green max-w-md mx-auto font-pixel">
      <h2 className="text-2xl font-bold text-neon-green mb-4 text-center">
        Save Game
      </h2>
      <p className="text-center text-white mb-6">
        Email:{" "}
        <a
          href="mailto:parthi2006a@gmail.com"
          className="text-neon-blue hover:underline"
        >
          parthi2006a@gmail.com
        </a>
      </p>
      <div className="space-y-4">
        {/* Save Game (Download Resume) */}
        <a
          href="/resume.pdf"
          download
          className="block bg-neon-blue text-white text-center px-4 py-2 rounded-lg hover:scale-105 hover:shadow-neon-blue transition-transform"
        >
          Save Game (Download Resume)
        </a>

        {/* Open GitHub */}
        <a
          href="https://github.com/your-github-profile"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-neon-green text-white text-center px-4 py-2 rounded-lg hover:scale-105 hover:shadow-neon-green transition-transform"
        >
          Open GitHub
        </a>

        {/* Open LinkedIn */}
        <a
          href="#"
          className="block bg-gray-700 text-white text-center px-4 py-2 rounded-lg hover:scale-105 hover:shadow-gray-500 transition-transform"
        >
          Open LinkedIn (Coming Soon)
        </a>
      </div>
    </div>
  );
};

export default SaveGame;