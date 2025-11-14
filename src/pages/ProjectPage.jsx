import React from "react";
import { useNavigate } from "react-router-dom";

const ProjectPage = ({ project }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0e0e1a] text-white font-pixel min-h-screen p-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="bg-neon-blue text-white px-4 py-2 rounded-lg hover:scale-105 hover:shadow-neon-blue transition-transform mb-6"
      >
        Back
      </button>

      {/* Banner Image */}
      <div className="bg-gray-800 rounded-lg shadow-lg mb-6">
        <img
          src={project?.banner || "/src/assets/images/placeholder.png"}
          alt={project?.title || "Project Banner"}
          className="w-full h-64 object-cover rounded-lg"
        />
      </div>

      {/* Project Details */}
      <div className="bg-[#1a1a2e] p-6 rounded-lg shadow-lg border-2 border-neon-green">
        <h1 className="text-3xl font-bold text-neon-green mb-4">
          {project?.title || "Project Title"}
        </h1>
        <p className="text-lg mb-4">{project?.description || "Project description goes here."}</p>

        {/* Tech Stack */}
        <div className="mb-4">
          <h2 className="text-xl font-bold text-neon-blue mb-2">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project?.tech?.map((tech, index) => (
              <span
                key={index}
                className="bg-gray-700 text-white text-sm px-2 py-1 rounded-full"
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
            className="bg-neon-green text-white px-4 py-2 rounded-lg hover:scale-105 hover:shadow-neon-green transition-transform"
          >
            View on GitHub
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectPage;