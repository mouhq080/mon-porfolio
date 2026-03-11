import { useState } from "react";
import { projectsData } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

const Projects = () => {
  const [filter, setFilter] = useState("all");
  
  // Obtenir les catégories uniques
  const categories = ["all", ...new Set(projectsData.map(project => project.category))];
  
  // Filtrer les projets
  const filteredProjects = filter === "all" 
    ? projectsData 
    : projectsData.filter(project => project.category === filter);

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Titre */}
        <h1 className="text-4xl font-bold text-center mb-4">Mes Projets</h1>
        <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
          Découvrez une sélection de mes projets récents. Chaque projet représente un défi unique et une opportunité d'apprentissage.
        </p>

        {/* Filtres */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full capitalize transition ${
                filter === cat
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-blue-100"
              }`}
            >
              {cat === "all" ? "Tous" : cat}
            </button>
          ))}
        </div>

        {/* Grille de projets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Message si aucun projet */}
        {filteredProjects.length === 0 && (
          <p className="text-center text-gray-500 text-lg">
            Aucun projet dans cette catégorie pour le moment.
          </p>
        )}
      </div>
    </div>
  );
};

export default Projects;