import { Metadata } from 'next';
import { ContactForm } from '@/components/contactForm';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Ponte en contacto conmigo para proyectos o colaboraciones',
  openGraph: {
    title: 'Contacto - Portafolio',
    description: 'Ponte en contacto conmigo para proyectos o colaboraciones',
  },
};

export default function ContactoPage() {
  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 bg-white">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-3 sm:mb-4">
          Contacto
        </h1>
        <p className="text-base sm:text-lg text-gray-900 mb-8 sm:mb-12 font-semibold">
          ¿Tienes un proyecto en mente o quieres colaborar? Envíame un mensaje y
          te responderé lo antes posible.
        </p>

        <div className="bg-white rounded-lg border-2 sm:border-4 border-gray-900 p-4 sm:p-6 md:p-8 mb-6 sm:mb-8">
          <ContactForm />
        </div>

        <div className="bg-gray-50 border-2 sm:border-4 border-gray-900 rounded-lg p-4 sm:p-6 md:p-8">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">
            Otras formas de contacto
          </h2>
          <div className="space-y-3 sm:space-y-4">
            <p className="text-gray-900 font-bold text-base sm:text-lg break-all">
              <span className="block mb-1">📧 Email</span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-gray-900 hover:underline decoration-2 sm:decoration-4 underline-offset-4 text-sm sm:text-base"
              >
                {personalInfo.email}
              </a>
            </p>
            <p className="text-gray-900 font-bold text-base sm:text-lg break-all">
              <span className="block mb-1">💼 LinkedIn</span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-900 hover:underline decoration-2 sm:decoration-4 underline-offset-4 text-sm sm:text-base"
              >
                {personalInfo.linkedin}
              </a>
            </p>
            <p className="text-gray-900 font-bold text-base sm:text-lg break-all">
              <span className="block mb-1">💻 GitHub</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-900 hover:underline decoration-2 sm:decoration-4 underline-offset-4 text-sm sm:text-base"
              >
                {personalInfo.github}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
