import profileImage from "../assets/IMG_9098.jpeg";   
const About = () => {
  const skills = [  
    "React",
    "JavaScript",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "Git",
    "Figma",
    "Responsive Design",
  ];

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-12">À propos de moi</h1>
        
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Colonne image */}
          <div className="flex justify-center">
            <div className="w-64 h-64 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full overflow-hidden shadow-xl">
              <img 
                 src={profileImage}
                 alt="Photo de profil" 
                 className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Colonne texte */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Développeur React passionné</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Bonjour ! Je suis étudiant en 2ème année dans le domaine de l'informatique , 
              passionné par React et la création d'applications modernes.
            </p>
            
            <p className="text-gray-700 mb-8 leading-relaxed">
              Mon objectif est de créer des expériences numériques qui allient 
              esthétique et fonctionnalité, tout en respectant les meilleures pratiques 
              du développement moderne.
            </p>
            
            <h3 className="text-xl font-semibold mb-4">Mes compétences techniques</h3>
            
            {/* Liste des compétences */}
            <div className="flex flex-wrap gap-2 mb-8">
              {skills.map((skill) => (
                <span 
                  key={skill} 
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
            
            {/* Bouton CV */}
            <a 
              href="#" 
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Télécharger mon CV
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;