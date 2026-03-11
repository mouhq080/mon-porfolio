import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici tu pourrais envoyer les données à un backend
    console.log("Formulaire soumis:", formData);
    setIsSubmitted(true);
    
    // Réinitialiser après 3 secondes
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-4">Me Contacter</h1>
        <p className="text-gray-600 text-center mb-12">
          N'hésitez pas à m'envoyer un message. Je vous répondrai dès que possible !
        </p>

        <div className="bg-white rounded-lg shadow-lg p-8">
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="text-green-500 text-5xl mb-4">✓</div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Message envoyé !
              </h2>
              <p className="text-gray-600">
                Merci de m'avoir contacté. Je vous répondrai dans les plus brefs délais.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Champ Nom */}
              <div>
                <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Mouhameth Dieng"
                />
              </div>

              {/* Champ Email */}
              <div>
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="mouha@example.com"
                />
              </div>

              {/* Champ Message */}
              <div>
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Votre message..."
                />
              </div>

              {/* Bouton Submit */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Envoyer le message
              </button>
            </form>
          )}
        </div>

        {/* Coordonnées */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-blue-600 text-3xl mb-2">📧</div>
            <h3 className="font-semibold">Email</h3>
            <p className="text-gray-600">diengmouhameth110@gmail.com</p>
          </div>
          <div className="text-center">
            <div className="text-blue-600 text-3xl mb-2">📱</div>
            <h3 className="font-semibold">Téléphone</h3>
            <p className="text-gray-600">78-472-41-77</p>
          </div>
          <div className="text-center">
            <div className="text-blue-600 text-3xl mb-2">📍</div>
            <h3 className="font-semibold">Localisation</h3>
            <p className="text-gray-600">Grand Mbao</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;