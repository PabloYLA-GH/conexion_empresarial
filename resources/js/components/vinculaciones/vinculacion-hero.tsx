import { Plus } from 'lucide-react';
import { usePage } from '@inertiajs/react';
import { login } from '@/routes';
import { PresentationLink } from '@/components/presentation-link';
import { Eyebrow } from '../home/section-heading';

export function VinculacionHero() {
    const { presentationMode } = usePage().props;

    return (
        <section className="relative mx-auto flex w-full max-w-[1216px] flex-col items-start gap-[24px] px-[18px] pt-[40px] md:px-0 lg:h-[278px] lg:flex-row lg:items-end lg:justify-between lg:gap-0 lg:pt-[70px]">
            <div className="flex w-full flex-col items-start gap-[20px] lg:w-[738px]">
                <Eyebrow>Vinculaciones</Eyebrow>
                <h1 className="font-heading text-trim w-full text-[40px] leading-[44px] font-extrabold tracking-[-1px] text-[#020618] md:text-[56px] md:leading-[54px] md:tracking-[-1.4px]">
                    Encuentra aliados,
                    <br />
                    proveedores y
                    <br />
                    oportunidades
                </h1>
                <p className="font-arial w-full text-[18px] leading-[29px] text-[#45556c]">
                    {presentationMode
                        ? 'Descubre integrantes dispuestos a colaborar y consulta sus perfiles públicos. Las solicitudes de contacto estarán disponibles en una siguiente etapa.'
                        : 'Descubre integrantes dispuestos a colaborar, consulta su perfil público y envía una solicitud de contacto directa con seguimiento en tu cuenta.'}
                </p>
            </div>

            <PresentationLink
                href={login().url}
                presentationHref="/pre-registro"
                presentationLabel="Quiero participar"
                className="flex shrink-0 items-center gap-[8px] rounded-[8px] bg-[#133260] px-[24px] py-[13px] font-bold text-white"
            >
                <Plus
                    aria-hidden
                    size={14}
                    strokeWidth={2}
                    className="text-white"
                />
                <span className="font-arial text-trim text-[14px] leading-[20px] font-bold whitespace-nowrap text-white">
                    Inicia sesión para publicar
                </span>
            </PresentationLink>
        </section>
    );
}
