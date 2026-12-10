import { Link, usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { dashboard, login, logout, register } from '@/routes';
import AppLogoIcon from '@/components/app-logo-icon';
import BrandLogo from '@/components/brand-logo';
import { PresentationLink } from '@/components/presentation-link';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { HairLine } from './glyph';

const nav = [
    { label: 'Inicio', href: '/' },
    { label: 'Directorio', href: '/directory' },
    { label: 'Próximamente', href: '/coming-soon' },
];

export function SiteHeader() {
    const { isCurrentUrl } = useCurrentUrl();
    const { auth, presentationMode } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="relative bg-white xl:h-[96px]">
            <div className="relative mx-auto w-full max-w-[1216px] px-[18px] xl:h-full xl:p-0">
                <div className="flex h-[56px] items-center justify-between xl:hidden">
                    <Link
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className="text-trim flex items-center gap-2 font-heading text-[20px] leading-[28px] font-extrabold tracking-[-0.45px] whitespace-nowrap text-[#133260]"
                    >
                        <span className="flex size-8 shrink-0 items-center justify-center">
                            <AppLogoIcon className="size-7" />
                        </span>
                        Cilider
                    </Link>
                    <button
                        type="button"
                        aria-controls="menu-principal"
                        aria-expanded={menuOpen}
                        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                        onClick={() => setMenuOpen((open) => !open)}
                        className="flex size-[24px] items-center justify-center text-[#133260]"
                    >
                        {menuOpen ? (
                            <X aria-hidden size={24} strokeWidth={1.75} />
                        ) : (
                            <Menu aria-hidden size={24} strokeWidth={1.75} />
                        )}
                    </button>
                </div>

                <div
                    id="menu-principal"
                    className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full z-40 h-[calc(100vh-56px)] flex-col items-stretch overflow-y-auto border-t border-solid border-[#e2e8f0] bg-[#f8fafc] px-[18px] pt-[40px] pb-[32px] xl:relative xl:inset-auto xl:z-auto xl:block xl:h-full xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0`}
                >
                    <Link
                        href="/"
                        aria-label="Cilider, ir al inicio"
                        className="hidden items-center xl:absolute xl:top-[8px] xl:left-0 xl:flex"
                    >
                        <BrandLogo className="h-[80px] w-auto" />
                    </Link>

                    <nav
                        aria-label="Navegación principal"
                        className="flex w-full flex-col items-start xl:absolute xl:top-[61px] xl:left-[394.05px] xl:w-[350px] xl:flex-row xl:items-center xl:justify-between xl:gap-0"
                    >
                        {nav.map((item) => {
                            const active = isCurrentUrl(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={active ? 'page' : undefined}
                                    onClick={() => setMenuOpen(false)}
                                    className={`text-trim relative py-[12px] font-arial text-[18px] leading-[24px] whitespace-nowrap xl:py-0 xl:text-[16px] ${
                                        active
                                            ? 'xl:after:content-[" "] font-extrabold text-[#133260] xl:after:absolute xl:after:top-[29px] xl:after:right-0 xl:after:left-0 xl:after:h-[2px] xl:after:bg-[#133260]'
                                            : 'font-semibold text-[#45556c]'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {presentationMode && (
                        <Link
                            href="/pre-registro"
                            onClick={() => setMenuOpen(false)}
                            className="mt-[32px] flex h-[50px] w-full items-center justify-center rounded-[8px] bg-[#133260] px-[18px] font-arial text-[16px] leading-[24px] font-bold text-white xl:absolute xl:top-[50px] xl:right-0 xl:mt-0 xl:h-[46px] xl:w-auto"
                        >
                            Quiero participar
                        </Link>
                    )}

                    {!presentationMode && (
                        <div className="mt-[40px] flex w-full flex-col gap-[12px] xl:mt-0 xl:contents">
                            <PresentationLink
                                href={auth.user ? dashboard() : login()}
                                className="text-trim flex h-[46px] w-full items-center justify-center rounded-[8px] border border-solid border-[#cad5e2] bg-white font-arial text-[14px] leading-[20px] font-bold whitespace-nowrap text-[#0f172b] xl:absolute xl:top-[66px] xl:left-[1010px] xl:h-auto xl:w-auto xl:border-0 xl:bg-transparent xl:font-semibold xl:text-[#45556c]"
                            >
                                {auth.user ? 'Ir al panel' : 'Iniciar sesión'}
                            </PresentationLink>
                            {auth.user ? (
                                <PresentationLink
                                    href={logout()}
                                    as="button"
                                    className="flex items-center justify-center rounded-[8px] bg-[#133260] px-[15px] py-[12px] font-bold text-white xl:absolute xl:top-[55px] xl:right-0"
                                >
                                    <span className="text-trim font-arial text-[12px] leading-[20px] font-bold whitespace-nowrap text-white">
                                        Cerrar sesión
                                    </span>
                                </PresentationLink>
                            ) : (
                                <PresentationLink
                                    href={register()}
                                    className="flex h-[46px] w-full items-center justify-center rounded-[8px] bg-[#133260] px-[15px] py-[12px] font-bold text-white xl:absolute xl:top-[55px] xl:left-[1115px] xl:h-auto xl:w-auto"
                                >
                                    <span className="text-trim font-arial text-[12px] leading-[20px] font-bold whitespace-nowrap text-white">
                                        Registrarme
                                    </span>
                                </PresentationLink>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className="absolute inset-x-0 bottom-0">
                <HairLine src="header-divider.svg" />
            </div>
        </header>
    );
}
