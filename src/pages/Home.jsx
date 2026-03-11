const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Bonjour, je suis <span className="text-blue-600">Mouhamet Dieng</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Développeur React passionné par la création d'applications web modernes, responsives et performantes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/projects"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Voir mes projets
            </a>
            <a
              href="/contact"
              className="bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-gray-900 transition"
            >
              Me contacter
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;