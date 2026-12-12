import {
    BriefcaseBusiness,
    Handshake,
    Lightbulb,
    Network,
    UsersRound,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const dimensions = [
    {
        number: '01',
        title: 'Personas',
        text: 'Talento, experiencia, conocimientos y capacidades al servicio de proyectos reales.',
        Icon: UsersRound,
    },
    {
        number: '02',
        title: 'Negocios',
        text: 'Empresas, emprendimientos, productos y servicios con identidad clara y trato directo.',
        Icon: BriefcaseBusiness,
    },
    {
        number: '03',
        title: 'Conexiones',
        text: 'Alianzas, redes de colaboración y oportunidades comerciales entre integrantes.',
        Icon: Network,
    },
    {
        number: '04',
        title: 'Innovación',
        text: 'Ideas, iniciativas y proyectos conjuntos que fortalecen la competitividad local.',
        Icon: Lightbulb,
    },
    {
        number: '05',
        title: 'Comunidad',
        text: 'Cooperación, confianza mutua, crecimiento y beneficios compartidos.',
        Icon: Handshake,
    },
];

const revealClass =
    'motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:animation-duration-[560ms] motion-safe:fill-mode-backwards';

export function ConceptSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        if (!('IntersectionObserver' in window)) {
            setRevealed(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setRevealed(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 },
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            aria-labelledby="concept-title"
            className="mx-auto flex w-full max-w-[1216px] flex-col gap-8 font-heading"
        >
            <div
                className={`grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-end md:gap-10 ${revealed ? revealClass : ''}`}
            >
                <div className="flex flex-col gap-3">
                    <p className="text-[13px] leading-[18px] font-bold tracking-[0.6px] text-[#133260] uppercase">
                        Concepto y filosofía
                    </p>
                    <h2
                        id="concept-title"
                        className="text-[30px] leading-[1.2] font-extrabold tracking-[-0.75px] text-[#020618] md:text-[36px]"
                    >
                        ¿Qué es Cilider?
                    </h2>
                </div>
                <p className="max-w-[650px] text-[15px] leading-[1.7] text-[#45556c] md:text-[16px]">
                    Cilider no es solamente un directorio empresarial. Es un
                    ecosistema pensado para articular capacidades,
                    conocimientos, negocios, experiencias y oportunidades reales
                    de crecimiento colectivo en cinco dimensiones
                    complementarias.
                </p>
            </div>

            <ol className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {dimensions.map((item, index) => (
                    <li
                        key={item.number}
                        className={`group relative flex min-h-[238px] flex-col overflow-hidden rounded-[12px] border border-[#dbe4ee] bg-[#eef3f8] p-5 text-[#0f172b] transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out hover:border-[#133260] hover:bg-[#133260] hover:shadow-[0_10px_22px_rgba(19,50,96,0.14)] motion-safe:hover:-translate-y-1 motion-reduce:transition-none min-[360px]:last:col-span-2 min-[360px]:last:min-h-[180px] md:last:col-span-1 md:last:min-h-[238px] ${revealed ? revealClass : ''}`}
                        style={
                            revealed
                                ? { animationDelay: `${index * 70}ms` }
                                : undefined
                        }
                    >
                        <div className="relative z-10 flex items-start justify-between gap-3">
                            <span className="text-[12px] leading-5 font-bold tracking-[0.12em] text-[#62748e] transition-colors duration-300 group-hover:text-white/80 motion-reduce:transition-none">
                                {item.number}
                            </span>
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-[#d4dfeb] bg-white/70 text-[#133260] transition-colors duration-300 group-hover:border-white/25 group-hover:bg-white/10 group-hover:text-white motion-reduce:transition-none">
                                <item.Icon
                                    aria-hidden="true"
                                    className="size-5 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
                                    strokeWidth={1.75}
                                />
                            </span>
                        </div>

                        <div className="relative z-10 mt-8">
                            <h3 className="text-[16px] leading-[24px] font-bold text-[#0f172b] transition-colors duration-300 group-hover:text-white motion-reduce:transition-none">
                                {item.title}
                            </h3>
                            <p className="mt-2 text-[14px] leading-[22px] text-[#45556c] transition-colors duration-300 group-hover:text-white/90 motion-reduce:transition-none">
                                {item.text}
                            </p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}
