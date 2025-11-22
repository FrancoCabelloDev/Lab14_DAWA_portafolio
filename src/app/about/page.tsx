import { Metadata } from 'next';
import Image from 'next/image';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
    title: 'Sobre Mí',
    description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title}`,
};

export default function AboutPage() {
    const skills = [
        'JavaScript/TypeScript',
        'React & Next.js',
        'Node.js & Express',
        'PostgreSQL & MongoDB',
        'Tailwind CSS',
        'Git & GitHub',
        'Docker',
        'AWS',
    ];

    return (
        <div className="container mx-auto px-4 py-8 sm:py-12">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 sm:mb-8">Sobre Mí</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
                    <div className="md:col-span-1">
                        <div className="relative w-full aspect-square rounded-lg overflow-hidden max-w-sm mx-auto md:max-w-none">
                            <Image
                                src={personalInfo.avatar}
                                alt={personalInfo.name}
                                fill
                                className="object-cover"
                                loading="lazy"
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                            ¡Hola! Soy {personalInfo.name}
                        </h2>
                        <div className="prose text-gray-700 space-y-3 sm:space-y-4 text-sm sm:text-base">
                            <p>
                                Soy desarrollador full stack enfocado en crear aplicaciones web modernas, rápidas y bien estructuradas. Me gusta trabajar tanto en el frontend como en el backend, usando tecnologías como React / Next.js, Django, Spring Boot y bases de datos relacionales en entornos en la nube.
                            </p>
                            <p>
                                He desarrollado proyectos como LifeFit, una plataforma web orientada a la gamificación del entrenamiento en gimnasios; Luxury Clothes, un e-commerce de moda; y diferentes soluciones académicas y profesionales que integran APIs, seguridad, autenticación con OAuth, despliegues en Vercel y servicios en AWS.
                            </p>
                            <p>
                                Disfruto aprender tecnologías nuevas, documentar lo que hago y trabajar en equipo. Mi objetivo es seguir construyendo productos digitales que resuelvan problemas reales.
                            </p>
                        </div>
                    </div>
                </div>

                <section>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                        Habilidades Técnicas
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                        {skills.map((skill) => (
                            <div
                                key={skill}
                                className="bg-white p-3 sm:p-4 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
                            >
                                <p className="font-semibold text-gray-800 text-sm sm:text-base">{skill}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}