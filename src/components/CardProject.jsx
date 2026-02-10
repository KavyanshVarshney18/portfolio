import { Github } from "lucide-react";

const CardProject = ({ Img, Title, Github: GithubLink }) => {
  return (
    <div className="group relative rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all">

      {/* Project Image */}
      <img
        src={Img}
        alt={Title}
        className="w-full h-[200px] object-cover group-hover:scale-105 transition-transform duration-500"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent">
        <h3 className="text-white font-semibold text-sm truncate">
          {Title}
        </h3>

        {GithubLink && GithubLink !== "Private" && (
          <a
            href={GithubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-purple-400 transition-colors"
            title="View on GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
        )}
      </div>
    </div>
  );
};

export default CardProject;
