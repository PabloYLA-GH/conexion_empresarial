import { HairLine, IMG } from './glyph';
import { TextLink } from './buttons';
import { SectionHeading } from './section-heading';

const profiles = [
    {
        title: 'Profesionales de la Salud',
        text: 'Especialistas, médicos, terapeutas y emprendedores dedicados al cuidado físico, mental y al bienestar integral.',
        image: 'ecosistema-salud.png',
    },
    {
        title: 'Talento Tech y Desarrollo',
        text: 'Desarrolladores, ingenieros y creadores de soluciones digitales que impulsan la innovación y la transformación tecnológica.',
        image: 'ecosistema-talento-tech.jpg',
    },
    {
        title: 'Deportistas',
        text: 'Atletas, entrenadores, gestores y marcas enfocadas en el rendimiento físico, la actividad deportiva y la salud activa.',
        image: 'ecosistema-deportistas.png',
    },
    {
        title: 'Energía y Sostenibilidad',
        text: 'Especialistas, consultores y empresas que desarrollan tecnologías limpias y soluciones para un futuro más sustentable.',
        image: 'ecosistema-sostenibilidad.png',
    },
];

export function EcosystemSection() {
    return (
        <section
            id="directorio"
            className="mx-auto flex w-full max-w-[1216px] flex-col gap-[40px] lg:h-[506px] lg:gap-[59px]"
        >
            <div className="flex flex-col items-start gap-[24px] lg:flex-row lg:items-end lg:justify-end lg:gap-[122px]">
                <SectionHeading
                    eyebrow="Concepto y filosofía"
                    title="¿Quiénes integran el ecosistema?"
                    className="min-w-px flex-1"
                >
                    Selecciona un perfil de integrante para explorar sus fichas
                    directamente en el directorio.
                </SectionHeading>
                <TextLink
                    href="/directory"
                    arrow="arrow-directory.svg"
                    arrowClassName="h-[9.333px] w-[9.334px]"
                    className="w-[200px] shrink-0 justify-between"
                    textClassName="text-[15px] text-center"
                >
                    Ver directorio completo
                </TextLink>
            </div>

            <div className="grid grid-cols-1 items-start gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
                {profiles.map((profile) => (
                    <article key={profile.title} className="flex flex-col">
                        <div className="relative h-[172px] w-full rounded-t-[12px] border-x border-t border-solid border-[#e2e8f0]">
                            <img
                                alt=""
                                src={`${IMG}/${profile.image}`}
                                className="pointer-events-none absolute inset-0 size-full max-w-none rounded-t-[12px] object-cover"
                            />
                        </div>
                        <div className="flex w-full flex-col items-start gap-[23px] rounded-b-[12px] border-x border-b border-solid border-[#e2e8f0] p-[20px]">
                            <div className="flex w-full flex-col items-start gap-[14px]">
                                <h3 className="text-trim w-full font-heading text-[14px] leading-[20px] font-bold text-[#0f172b]">
                                    {profile.title}
                                </h3>
                                <p className="text-trim w-full font-arial text-[12px] leading-[19.5px] text-[#45556c]">
                                    {profile.text}
                                </p>
                            </div>
                            <div className="flex w-full flex-col items-start gap-[12px]">
                                <HairLine src="divider-card-small.svg" />
                                <TextLink
                                    href="/directory"
                                    arrow="arrow-explorar.svg"
                                >
                                    Explorar
                                </TextLink>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
