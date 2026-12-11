import { Link } from '@inertiajs/react';
import { register } from '@/routes';
import { FillIcon, Glyph } from './glyph';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

export function CtaSection() {
    const revealRef = useScrollReveal<HTMLElement>();

    return (
        <section
            ref={revealRef}
            className="visual-cta relative isolate mx-auto flex w-full max-w-[1217px] flex-col items-start overflow-hidden rounded-[16px] bg-[#133260] p-[24px] shadow-[0_20px_40px_rgba(19,50,96,0.16)] lg:min-h-[276px] lg:pt-[67px] lg:pr-[73px] lg:pb-[67px] lg:pl-[48px]"
        >
            <div className="relative z-10 flex w-full flex-col items-start gap-[32px] lg:flex-row lg:items-center lg:gap-[117px]">
                <div className="flex min-w-px flex-1 flex-col items-start gap-[27px]">
                    <h2 className="w-full font-heading text-[30px] leading-[36px] font-extrabold tracking-[-0.75px] text-white text-trim">
                        Forma parte de Comunidad 360° desde esta primera etapa
                    </h2>
                    <p className="w-full font-arial text-[16px] leading-[26px] text-[#e2e8f0] text-trim">
                        Crea tu cuenta, registra tu perfil empresarial o
                        profesional y comienza a conectar con aliados,
                        proveedores y oportunidades de la comunidad.
                    </p>
                </div>
                <div className="flex w-full shrink-0 flex-col items-stretch gap-[9px] sm:flex-row sm:items-center lg:w-auto">
                    <Link
                        href={register()}
                        className="group flex shrink-0 items-center justify-center gap-[10px] rounded-[8px] border border-solid border-white bg-white px-[25px] py-[20px] shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:bg-[#f8fafc] hover:shadow-[0_12px_24px_rgba(0,0,0,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-0 motion-reduce:transform-none"
                    >
                        <Glyph
                            src="icon-register.svg"
                            className="h-[15.6px] w-[17.333px] transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transform-none"
                            inset="-5.56% -5% -5.55% -5%"
                        />
                        <span className="font-arial text-[14px] leading-[20px] font-bold whitespace-nowrap text-[#133260] text-trim">
                            Registrarme ahora
                        </span>
                    </Link>
                    <Link
                        href="/directory"
                        className="group flex shrink-0 items-center justify-center gap-[10px] rounded-[8px] border border-solid border-[#4f5d72] bg-[#142743] px-[25px] py-[20px] transition-[transform,border-color,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#90a1b9] hover:bg-[#1c4374] hover:shadow-[0_12px_24px_rgba(0,0,0,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-0 motion-reduce:transform-none"
                    >
                        <FillIcon
                            src="icon-directory.svg"
                            className="size-[16px]"
                        />
                        <span className="font-arial text-[14px] leading-[20px] font-bold whitespace-nowrap text-white text-trim">
                            Explorar directorio
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
