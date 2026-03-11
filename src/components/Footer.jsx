const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="mb-2">&copy; {currentYear} Mon Portfolio. Tous droits réservés.</p>
        <p className="text-gray-400 text-sm">
          Développé avec React, Tailwind CSS et beaucoup de ❤️
        </p>
      </div>
    </footer>
  );
};

export default Footer;