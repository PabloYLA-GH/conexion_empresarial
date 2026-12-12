import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { FillIcon, Glyph, HairLine } from '@/components/home/glyph';
import {
    initialDirectoryFilters,
    type DirectoryFilterValues,
} from '@/lib/company-filters';

const sortOptions = ['Nombre A-Z', 'Nombre Z-A'];

const labelClass =
    'text-trim w-full font-arial text-[13px] leading-[18px] font-bold text-[#314158]';
const controlClass =
    'flex w-full items-center gap-[8px] rounded-[8px] border border-solid bg-[#f8fafc] px-[20px]';

type DropdownProps = {
    id: string;
    label: string;
    placeholder: string;
    options: string[];
    value: string;
    onChange: (value: string) => void;
};

function DropdownField({
    id,
    label,
    placeholder,
    options,
    value,
    onChange,
}: DropdownProps) {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const root = useRef<HTMLDivElement>(null);
    const allOptions = [placeholder, ...options];
    const selectedIndex = value ? Math.max(options.indexOf(value) + 1, 0) : 0;

    useEffect(() => {
        const onPointerDown = (event: PointerEvent) => {
            if (!root.current?.contains(event.target as Node)) {
                setOpen(false);
            }
        };

        document.addEventListener('pointerdown', onPointerDown);
        return () => document.removeEventListener('pointerdown', onPointerDown);
    }, []);

    const choose = (index: number) => {
        onChange(index === 0 ? '' : (options[index - 1] ?? ''));
        setActive(index);
        setOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key === 'Escape') {
            setOpen(false);
        } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            setOpen(true);
            setActive((current) => {
                const next = open ? current : selectedIndex;
                return event.key === 'ArrowDown'
                    ? Math.min(next + 1, allOptions.length - 1)
                    : Math.max(next - 1, 0);
            });
        } else if (event.key === 'Enter' && open) {
            event.preventDefault();
            choose(active);
        }
    };

    return (
        <div className="flex w-full flex-col items-start gap-[10px]">
            <label htmlFor={id} className={labelClass}>
                {label}
            </label>
            <div
                ref={root}
                onKeyDown={onKeyDown}
                className="relative h-[44px] w-full"
            >
                <button
                    id={id}
                    type="button"
                    aria-haspopup="listbox"
                    aria-controls={`${id}-options`}
                    aria-expanded={open}
                    onClick={() => {
                        setActive(selectedIndex);
                        setOpen((current) => !current);
                    }}
                    className={`h-full cursor-pointer justify-between text-left transition-colors duration-200 hover:border-[#133260] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133260] motion-reduce:transition-none ${controlClass} ${
                        open ? 'border-[#0f172b]' : 'border-[#cad5e2]'
                    }`}
                >
                    <span className="truncate font-heading text-[15px] text-[#314158]">
                        {value || placeholder}
                    </span>
                    <Glyph
                        src="chevron-down.svg"
                        className="h-[6.5px] w-[13px] shrink-0"
                        inset="-5.44% -2.72% -10.88% -2.72%"
                    />
                </button>

                {open && (
                    <ul
                        id={`${id}-options`}
                        role="listbox"
                        aria-labelledby={id}
                        className="absolute top-[calc(100%+6px)] left-0 z-20 flex max-h-60 w-full flex-col gap-[5px] overflow-y-auto rounded-[12px] border border-solid border-[#e2e8f0] bg-white px-[14px] py-[18px]"
                    >
                        {allOptions.map((option, index) => (
                            <li
                                key={option}
                                role="option"
                                aria-selected={selectedIndex === index}
                                onMouseEnter={() => setActive(index)}
                                onClick={() => choose(index)}
                                className={`flex min-h-[32px] shrink-0 cursor-pointer items-center rounded-[6px] px-[11px] font-arial text-[15px] ${
                                    active === index
                                        ? 'bg-[#f8fafc] text-[#0f172b]'
                                        : 'text-[#62748e]'
                                }`}
                            >
                                {option}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

type DirectoryFiltersProps = {
    filters: DirectoryFilterValues;
    categories: string[];
    locations: string[];
    onChange: (filters: DirectoryFilterValues) => void;
};

export function DirectoryFilters({
    filters,
    categories,
    locations,
    onChange,
}: DirectoryFiltersProps) {
    return (
        <form
            role="search"
            aria-label="Filtros y búsqueda"
            onSubmit={(event) => event.preventDefault()}
            className="flex w-full shrink-0 items-start self-start rounded-[12px] border border-solid border-[#e2e8f0] bg-white px-[20px] pt-[24px] pb-[35px] lg:w-[280px]"
        >
            <div className="flex min-w-px flex-1 flex-col items-start gap-[24px]">
                <div className="flex w-full flex-col items-center gap-[14px]">
                    <div className="flex w-full flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-[8px]">
                            <FillIcon
                                src="icon-filters.svg"
                                className="size-[16px]"
                            />
                            <h2 className="text-trim font-heading text-[16px] leading-[22px] font-bold whitespace-nowrap text-[#0f172b]">
                                Filtros y búsqueda
                            </h2>
                        </div>
                        <button
                            type="button"
                            onClick={() => onChange(initialDirectoryFilters)}
                            className="group ml-auto flex shrink-0 cursor-pointer items-center gap-[4px] rounded-[8px] font-heading transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133260] motion-reduce:transition-none"
                        >
                            <Glyph
                                src="icon-reset.svg"
                                className="size-[9px]"
                                inset="-5.56%"
                            />
                            <span className="text-trim font-heading text-[14px] leading-[20px] whitespace-nowrap text-[#62748e] group-hover:text-[#133260]">
                                Limpiar
                            </span>
                        </button>
                    </div>
                    <HairLine src="divider-filters.svg" />
                </div>

                <div className="flex w-full flex-col items-start gap-[15px]">
                    <div className="flex w-full flex-col items-start gap-[10px]">
                        <label htmlFor="q" className={labelClass}>
                            Buscador general
                        </label>
                        <div
                            className={`h-[46px] border-[#cad5e2] ${controlClass}`}
                        >
                            <Glyph
                                src="icon-search.svg"
                                className="size-[12px]"
                                inset="-5.56%"
                            />
                            <input
                                id="q"
                                name="q"
                                type="search"
                                value={filters.query}
                                onChange={(event) =>
                                    onChange({
                                        ...filters,
                                        query: event.target.value,
                                    })
                                }
                                placeholder="Nombre, negocio, servicio..."
                                className="min-w-px flex-1 bg-transparent font-arial text-[15px] text-[#0f172b] outline-none placeholder:text-[#0f172b]/50 [&::-webkit-search-cancel-button]:hidden"
                            />
                        </div>
                    </div>
                    <DropdownField
                        id="categoria"
                        label="Categoría"
                        placeholder="Todas las categorías"
                        options={categories}
                        value={filters.category}
                        onChange={(category) =>
                            onChange({ ...filters, category })
                        }
                    />
                    <DropdownField
                        id="ubicacion"
                        label="Ubicación"
                        placeholder="Todas las ubicaciones"
                        options={locations}
                        value={filters.location}
                        onChange={(location) =>
                            onChange({ ...filters, location })
                        }
                    />
                    <DropdownField
                        id="orden"
                        label="Ordenar por"
                        placeholder="Destacados primero"
                        options={sortOptions}
                        value={filters.sort}
                        onChange={(sort) => onChange({ ...filters, sort })}
                    />
                </div>
            </div>
        </form>
    );
}
