import { Link } from '@inertiajs/react';
import { Facebook, Instagram, Linkedin, Phone } from 'lucide-react';
import BrandLogo from '@/components/brand-logo';
import { PresentationLink } from '@/components/presentation-link';
import { FillIcon } from './glyph';

const heading =
    'text-trim w-full font-heading text-[13px] leading-[18px] font-semibold tracking-[0.5px] text-[#e2e8f0] uppercase';
const link =
    'text-trim w-full font-arial text-[15px] leading-[22px] text-[#a8b6c8]';

export function SiteFooter() {
    return (
        <footer className="bg-[#151618] pt-[93px] pb-[98px]">
            <div className="mx-auto flex w-full max-w-[1216px] flex-col items-start gap-12 px-4 sm:grid sm:grid-cols-2 xl:flex xl:flex-row xl:gap-[58px] xl:pr-0 xl:pl-[2px]">
                <div className="flex w-full min-w-0 flex-col items-start gap-[78px] xl:w-[307.96px] xl:shrink-0">
                    <div className="flex w-full flex-col items-start gap-[25px] xl:w-[268px]">
                        <BrandLogo className="h-[104px] w-auto max-w-full brightness-0 invert" />
                        <p className="text-trim font-arial text-[14px] leading-[22.75px] text-[#90a1b9]">
                            Conectamos personas, negocios y
                            <br />
                            oportunidades para impulsar el crecimiento
                            <br />
                            de nuestra comunidad.
                        </p>
                        <p className="text-trim font-arial text-[13px] leading-[19px] text-[#90a1b9]">
                            Plataforma digital de vinculación empresarial,
                            <br />
                            profesional y comunitaria.
                        </p>
                    </div>
                    <p className="text-trim font-arial text-[13px] leading-[19px] text-[#90a1b9] xl:whitespace-nowrap">
                        © 2026 Cilider. Todos los derechos reservados.
                    </p>
                </div>

                <nav
                    aria-label="Navegación del pie de página"
                    className="flex w-full min-w-0 flex-col items-start gap-[22px] xl:w-[221px] xl:shrink-0"
                >
                    <p className={heading}>Navegación</p>
                    <Link href="/" className={link}>
                        Inicio
                    </Link>
                    <Link href="/directory" className={link}>
                        Directorio empresarial y profesional
                    </Link>
                    <Link href="/coming-soon" className={link}>
                        Próximamente
                    </Link>
                </nav>

                <div className="flex w-full min-w-0 flex-col items-start gap-[17px] xl:w-[238px] xl:shrink-0">
                    <p className={heading}>Contacto y comunidad</p>
                    <p className="flex items-center gap-[8px]">
                        <FillIcon src="icon-mail.svg" className="size-[16px]" />
                        <a
                            href="mailto:contacto@cilider.org"
                            className="text-trim font-arial text-[15px] leading-[22px] break-all text-[#a8b6c8] xl:whitespace-nowrap"
                        >
                            contacto@cilider.org
                        </a>
                    </p>
                    <p className="flex items-center gap-[8px] font-arial text-[15px] leading-[22px] text-[#a8b6c8]">
                        <Phone aria-hidden="true" size={16} />
                        <span>Teléfono próximamente</span>
                    </p>
                    <div className="flex items-center gap-4 text-[#90a1b9]">
                        <span
                            role="img"
                            aria-label="Facebook próximamente"
                            title="Facebook próximamente"
                        >
                            <Facebook aria-hidden="true" size={18} />
                        </span>
                        <span
                            role="img"
                            aria-label="Instagram próximamente"
                            title="Instagram próximamente"
                        >
                            <Instagram aria-hidden="true" size={18} />
                        </span>
                        <span
                            role="img"
                            aria-label="LinkedIn próximamente"
                            title="LinkedIn próximamente"
                        >
                            <Linkedin aria-hidden="true" size={18} />
                        </span>
                    </div>
                </div>

                <div className="flex w-full min-w-0 flex-col items-start gap-[21px] xl:w-[187px] xl:shrink-0">
                    <p className={heading}>Enlaces institucionales</p>
                    <PresentationLink
                        href="/register"
                        presentationHref="/pre-registro"
                        presentationLabel="Pre-registro de interesados"
                        className={link}
                    >
                        Registrar perfil en el directorio
                    </PresentationLink>
                    <PresentationLink href="/login" className={link}>
                        Acceso para integrantes
                    </PresentationLink>
                    <Link href="/aviso-de-privacidad" className={link}>
                        Aviso de privacidad
                    </Link>
                    <Link href="/terminos-de-uso" className={link}>
                        Términos de uso
                    </Link>
                </div>
            </div>
        </footer>
    );
}
