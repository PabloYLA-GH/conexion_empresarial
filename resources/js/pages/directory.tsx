import { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { DirectoryFilters } from '@/components/directory/directory-filters';
import { DirectoryHero } from '@/components/directory/directory-hero';
import { actionButtonClass } from '@/components/home/buttons';
import { FillIcon, Glyph } from '@/components/home/glyph';
import { ProfileCard } from '@/components/home/profile-card';
import { PresentationLink } from '@/components/presentation-link';
import { companies } from '@/data/companies';
import {
    filterCompanies,
    initialDirectoryFilters,
} from '@/lib/company-filters';
import { directory, register } from '@/routes';

const collator = new Intl.Collator('es', { sensitivity: 'base' });
const categories = [
    ...new Set(companies.map((company) => company.category)),
].sort(collator.compare);
const locations = [
    ...new Set(companies.map((company) => company.location)),
].sort(collator.compare);

export default function Directorio() {
    const { presentationMode } = usePage().props;
    const [filters, setFilters] = useState(initialDirectoryFilters);
    const visibleCompanies = filterCompanies(companies, filters);

    return (
        <>
            <Head title="Directorio" />
            <main>
                <DirectoryHero />
                <div className="mt-[96px] border-t border-solid border-[#e2e8f0] bg-[#f8fafc] pt-[92px] pb-[156px]">
                    <div className="mx-auto flex w-full max-w-[1216px] flex-col items-start gap-[32px] px-[18px] md:px-0 lg:flex-row lg:gap-[17px]">
                        <DirectoryFilters
                            filters={filters}
                            categories={categories}
                            locations={locations}
                            onChange={setFilters}
                        />
                        <section
                            aria-label="Perfiles"
                            className="flex w-full min-w-px flex-1 flex-col items-start gap-[36px]"
                        >
                            <p
                                aria-live="polite"
                                className="flex flex-wrap items-center gap-[9px] font-arial text-[12px] leading-[16px] text-[#45556c]"
                            >
                                <span>
                                    Mostrando{' '}
                                    <strong className="font-bold text-[#0f172b]">
                                        {visibleCompanies.length}{' '}
                                    </strong>
                                    {visibleCompanies.length === 1
                                        ? 'perfil'
                                        : 'perfiles'}
                                </span>
                            </p>
                            {visibleCompanies.length > 0 ? (
                                <div className="grid w-full grid-cols-1 gap-x-[18.5px] gap-y-[18px] sm:grid-cols-2 lg:grid-cols-3">
                                    {visibleCompanies.map((profile) => (
                                        <ProfileCard
                                            key={profile.slug}
                                            profile={profile}
                                            className="sm:min-h-[533px]"
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="flex w-full flex-col items-start gap-4 rounded-[12px] border border-[#e2e8f0] bg-white p-8">
                                    <p className="font-heading text-lg font-bold text-[#0f172b]">
                                        No encontramos empresas con estos
                                        filtros.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setFilters(initialDirectoryFilters)
                                        }
                                        className="rounded-[8px] font-heading text-sm font-bold text-[#133260] underline transition-colors duration-200 hover:text-[#142743] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#133260]"
                                    >
                                        Limpiar filtros
                                    </button>
                                </div>
                            )}
                            <div className="flex w-full flex-col items-start gap-[80px] rounded-[16px] bg-[#133260] px-[35px] py-[67px] md:hidden">
                                <div className="flex w-full flex-col items-start gap-[27px]">
                                    <h2 className="text-trim w-full font-heading text-[26px] leading-[36px] font-extrabold tracking-[-0.75px] text-white">
                                        Forma parte de Cilider desde esta
                                        primera etapa
                                    </h2>
                                    <p className="text-trim w-full font-arial text-[14px] leading-[26px] text-[#e2e8f0]">
                                        {presentationMode
                                            ? 'Si te interesa participar en Cilider, déjanos tus datos y te contactaremos en la siguiente etapa.'
                                            : 'Crea tu cuenta, registra tu perfil empresarial o profesional y comienza a conectar con aliados, proveedores y oportunidades de la comunidad.'}
                                    </p>
                                </div>
                                <div className="flex w-full flex-col gap-[9px]">
                                    <Link
                                        href={directory()}
                                        className={`flex w-full items-center justify-center gap-[10px] border border-[#4f5d72] bg-[#142743] px-[25px] py-[20px] text-white hover:border-[#8fa4be] hover:bg-[#1b3d69] hover:shadow-[0_6px_14px_rgba(3,15,35,0.16)] focus-visible:outline-white ${actionButtonClass}`}
                                    >
                                        <FillIcon
                                            src="icon-directory.svg"
                                            className="size-[16px]"
                                        />
                                        <span className="text-trim font-heading text-[14px] leading-[20px] font-bold whitespace-nowrap text-white">
                                            Explorar directorio
                                        </span>
                                    </Link>
                                    <PresentationLink
                                        href={register()}
                                        presentationHref="/pre-registro"
                                        presentationLabel="Quiero participar"
                                        className={`flex w-full items-center justify-center gap-[10px] border border-white bg-white px-[25px] py-[20px] text-[#133260] hover:bg-[#eef3f8] hover:shadow-[0_6px_14px_rgba(3,15,35,0.16)] focus-visible:outline-white ${actionButtonClass}`}
                                    >
                                        <Glyph
                                            src="icon-register.svg"
                                            className="h-[15.6px] w-[17.333px]"
                                            inset="-5.56% -5% -5.55% -5%"
                                        />
                                        <span className="text-trim font-heading text-[14px] leading-[20px] font-bold whitespace-nowrap text-[#133260]">
                                            Registrarme ahora
                                        </span>
                                    </PresentationLink>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
        </>
    );
}
