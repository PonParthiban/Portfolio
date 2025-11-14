import React from "react";
import { useNavigate } from "react-router-dom";

const ProjectPage = ({ project }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0e0e1a] text-white font-pixel min-h-screen p-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="bg-neon-blue text-white px-6 py-3 rounded-lg hover:scale-105 hover:shadow-neon-blue transition-transform duration-300 mb-8"
      >
        Back
      </button>

      {/* Banner Image */}
      <div className="bg-gray-800 rounded-lg shadow-2xl mb-8">
        <img
          src={project?.banner || "/src/assets/images/placeholder.png"}
          alt={project?.title || "Project Banner"}
          className="w-full h-72 object-cover rounded-lg"
        />
      </div>

      {/* Project Details */}
      <div className="bg-[#1a1a2e] p-8 rounded-xl shadow-lg border-4 border-neon-green">
        <h1 className="text-4xl font-bold text-neon-green mb-6">
          {project?.title || "Project Title"}
        </h1>
        <p className="text-lg mb-6">
          {project?.description || "Project description goes here."}
        </p>

        {/* Tech Stack */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-neon-blue mb-4">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {project?.tech?.map((tech, index) => (
              <span
                key={index}
                className="bg-gray-700 text-white text-sm px-3 py-1 rounded-full shadow-md"
              >
                {tech}
              </span>
            )) || <span>No tech stack provided.</span>}
          </div>
        </div>

        {/* GitHub Link */}
        {project?.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-neon-green text-white px-6 py-3 rounded-lg hover:scale-105 hover:shadow-neon-green transition-transform duration-300"
          >
            View on GitHub
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectPage;