import { Compass, UserPlus } from 'lucide-react';
import { usePage } from '@inertiajs/react';
import { register } from '@/routes';
import { PresentationLink } from '@/components/presentation-link';
import { actionButtonClass } from '@/components/home/buttons';

export function ProximamenteCta() {
    const { presentationMode } = usePage().props;

    return (
        <>
            <section className="mx-auto flex w-full max-w-[1216px] flex-col items-start gap-[80px] rounded-[16px] bg-[#133260] px-[35px] py-[67px] md:hidden">
                <div className="flex w-full flex-col items-start gap-[27px]">
                    <h2 className="text-trim w-full font-heading text-[26px] leading-[36px] font-extrabold tracking-[-0.75px] text-white">
                        Forma parte de Cilider desde esta primera etapa
                    </h2>
                    <p className="w-full font-arial text-[14px] leading-[26px] text-[#e2e8f0]">
                        {presentationMode
                            ? 'Explora las empresas de la comunidad. Si te interesa participar, déjanos tus datos y te contactaremos en la siguiente etapa.'
                            : 'Crea tu cuenta, registra tu perfil empresarial o profesional y comienza a conectar con aliados, proveedores y oportunidades de la comunidad.'}
                    </p>
                </div>
                <div className="flex w-full flex-col gap-[9px]">
                    <a
                        href="/directory"
                        className={`flex w-full items-center justify-center gap-[10px] border border-[#4f5d72] bg-[#142743] px-[25px] py-[20px] text-white hover:border-[#8fa4be] hover:bg-[#1b3d69] hover:shadow-[0_6px_14px_rgba(3,15,35,0.16)] focus-visible:outline-white ${actionButtonClass}`}
                    >
                        <Compass
                            aria-hidden
                            size={16}
                            strokeWidth={1.75}
                            className="text-white"
                        />
                        <span className="text-trim font-heading text-[16px] leading-[24px] font-bold whitespace-nowrap text-white">
                            Explorar directorio
                        </span>
                    </a>
                    <PresentationLink
                        href={register().url}
                        presentationHref="/pre-registro"
                        presentationLabel="Quiero participar"
                        className={`flex w-full items-center justify-center gap-[10px] border border-white bg-white px-[25px] py-[20px] text-[16px] leading-[24px] text-[#133260] hover:bg-[#eef3f8] hover:shadow-[0_6px_14px_rgba(3,15,35,0.16)] focus-visible:outline-white ${actionButtonClass}`}
                    >
                        <UserPlus
                            aria-hidden
                            size={16}
                            strokeWidth={1.75}
                            className="text-[#133260]"
                        />
                        <span className="text-trim font-heading text-[16px] leading-[24px] font-bold whitespace-nowrap text-[#133260]">
                            Registrarme ahora
                        </span>
                    </PresentationLink>
                </div>
            </section>
            <section className="mx-auto hidden w-full max-w-[1216px] flex-col items-start gap-[24px] rounded-[16px] bg-[#133260] p-[24px] md:flex lg:h-[276px] lg:flex-row lg:items-center lg:justify-between lg:gap-0 lg:pt-[61px] lg:pr-[73px] lg:pb-[61px] lg:pl-[48px]">
                <div className="flex w-full flex-col items-start gap-[16px] lg:w-[560px]">
                    <h2 className="text-trim w-full font-heading text-[30px] leading-[31px] font-extrabold tracking-[-0.75px] text-white">
                        Comienza hoy en los módulos activos de
                        <br />
                        la primera etapa
                    </h2>
                    <p className="w-full font-arial text-[16px] leading-[26px] text-[#e2e8f0]">
                        {presentationMode
                            ? 'Ya puedes explorar el Directorio. Si te interesa participar, completa el pre-registro y te contactaremos en la siguiente etapa.'
                            : 'Mientras preparamos estas nuevas áreas, ya puedes explorar el Directorio, publicar en Vinculaciones y registrar tu perfil para revisión.'}
                    </p>
                </div>

                <div className="flex w-full shrink-0 flex-col gap-[10px] sm:w-auto sm:flex-row sm:items-center">
                    <a
                        href="/directory"
                        className={`flex h-[56px] w-full items-center justify-center gap-[10px] border border-[#4f5d72] bg-[#142743] text-white hover:border-[#8fa4be] hover:bg-[#1b3d69] hover:shadow-[0_6px_14px_rgba(3,15,35,0.16)] focus-visible:outline-white sm:w-[190px] ${actionButtonClass}`}
                    >
                        <Compass
                            aria-hidden
                            size={16}
                            strokeWidth={1.75}
                            className="text-white"
                        />
                        <span className="text-trim font-heading text-[16px] leading-[24px] font-bold whitespace-nowrap text-white">
                            Explorar directorio
                        </span>
                    </a>
                    <PresentationLink
                        href={register().url}
                        presentationHref="/pre-registro"
                        presentationLabel="Quiero participar"
                        className={`flex h-[56px] w-full items-center justify-center gap-[10px] border border-white bg-white text-[16px] leading-[24px] text-[#133260] hover:bg-[#eef3f8] hover:shadow-[0_6px_14px_rgba(3,15,35,0.16)] focus-visible:outline-white sm:w-[190px] ${actionButtonClass}`}
                    >
                        <UserPlus
                            aria-hidden
                            size={16}
                            strokeWidth={1.75}
                            className="text-[#133260]"
                        />
                        <span className="text-trim font-heading text-[16px] leading-[24px] font-bold whitespace-nowrap text-[#133260]">
                            Registrarme ahora
                        </span>
                    </PresentationLink>
                </div>
            </section>
        </>
    );
}
