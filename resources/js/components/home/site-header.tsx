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
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const activeIndex = nav.findIndex((item) => isCurrentUrl(item.href));
    const indicatorIndex = hoveredIndex ?? activeIndex;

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
                        className="hidden items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#133260] xl:absolute xl:top-1/2 xl:left-0 xl:flex xl:-translate-y-1/2"
                    >
                        <span className="flex h-[56px] w-[92px] items-start justify-center overflow-hidden">
                            <BrandLogo className="h-[88px] w-auto" />
                        </span>
                    </Link>

                    <nav
                        aria-label="Navegación principal"
                        onMouseLeave={() => setHoveredIndex(null)}
                        onBlur={(event) => {
                            if (
                                !event.currentTarget.contains(
                                    event.relatedTarget,
                                )
                            ) {
                                setHoveredIndex(null);
                            }
                        }}
                        className="relative flex w-full flex-col items-stretch rounded-[16px] border border-[#e2e8f0] bg-white p-2 shadow-[0_4px_14px_rgba(19,50,96,0.04)] xl:absolute xl:top-1/2 xl:left-1/2 xl:grid xl:w-[480px] xl:-translate-x-1/2 xl:-translate-y-1/2 xl:grid-cols-3 xl:gap-1 xl:rounded-[18px] xl:border-[#dbe5f0] xl:bg-[#f3f7fb] xl:p-1"
                    >
                        {indicatorIndex >= 0 && (
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute top-[5px] bottom-[5px] left-[5px] hidden rounded-[14px] bg-[#133260] shadow-[0_2px_8px_rgba(19,50,96,0.18)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none xl:block"
                                style={{
                                    width: 'calc((100% - 18px) / 3)',
                                    transform: `translateX(${indicatorIndex * 100}%) translateX(${indicatorIndex * 4}px)`,
                                }}
                            />
                        )}
                        {nav.map((item, index) => {
                            const active = isCurrentUrl(item.href);
                            const selected = index === indicatorIndex;

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={active ? 'page' : undefined}
                                    onClick={() => setMenuOpen(false)}
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onFocus={() => setHoveredIndex(index)}
                                    className={`relative z-10 flex min-h-[44px] items-center rounded-[12px] px-4 font-heading text-[16px] leading-[24px] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#133260] motion-reduce:transition-none xl:min-h-[40px] xl:justify-center xl:rounded-[14px] xl:px-2 xl:text-[15px] ${
                                        active
                                            ? 'bg-[#133260] font-bold text-white xl:bg-transparent'
                                            : 'font-semibold text-[#45556c] hover:bg-[#f3f7fb] hover:text-[#133260] xl:hover:bg-transparent'
                                    } ${
                                        selected
                                            ? 'xl:text-white xl:hover:text-white'
                                            : active
                                              ? 'xl:text-[#133260]'
                                              : ''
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
                            className="mt-[32px] flex h-[50px] w-full items-center justify-center rounded-[8px] bg-[#133260] px-[18px] font-heading text-[16px] leading-[24px] font-bold text-white transition-[background-color,box-shadow] duration-200 hover:bg-[#142743] hover:shadow-[0_6px_14px_rgba(19,50,96,0.14)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#133260] motion-reduce:transition-none xl:absolute xl:top-1/2 xl:right-0 xl:mt-0 xl:h-[46px] xl:w-auto xl:-translate-y-1/2"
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
