import React from "react";

const SaveGame = () => {
  return (
    <div className="bg-[#0e0e1a] p-10 rounded-xl shadow-xl border-4 border-neon-green max-w-lg mx-auto font-pixel">
      <h2 className="text-4xl font-bold text-neon-green mb-8 text-center">
        Save Game
      </h2>
      <p className="text-center text-white mb-10">
        <span className="block text-lg">Email:</span>
        <a
          href="mailto:parthi2006a@gmail.com"
          className="text-neon-blue hover:underline hover:text-neon-green transition-colors text-xl"
        >
          parthi2006a@gmail.com
        </a>
      </p>
      <div className="space-y-6">
        {/* Save Game (Download Resume) */}
        <a
          href="/resume.pdf"
          download
          className="block bg-neon-blue text-white text-center px-6 py-3 rounded-lg hover:scale-105 hover:shadow-neon-blue transition-transform duration-300"
          aria-label="Download Resume"
        >
          Save Game (Download Resume)
        </a>

        {/* Open GitHub */}
        <a
          href="https://github.com/your-github-profile"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-neon-green text-white text-center px-6 py-3 rounded-lg hover:scale-105 hover:shadow-neon-green transition-transform duration-300"
          aria-label="Open GitHub Profile"
        >
          Open GitHub
        </a>

        {/* Open LinkedIn */}
        <a
          href="#"
          className="block bg-gray-700 text-white text-center px-6 py-3 rounded-lg hover:scale-105 hover:shadow-gray-500 transition-transform duration-300"
          aria-label="Open LinkedIn (Coming Soon)"
        >
          Open LinkedIn (Coming Soon)
        </a>
      </div>
    </div>
  );
};

export default SaveGame;