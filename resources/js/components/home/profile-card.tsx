import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Company } from '@/data/companies';
import { actionButtonClass } from './buttons';
import { FillIcon, HairLine } from './glyph';
import { ProfileModal } from './profile-modal';

export function ProfileCard({
    profile,
    className = '',
}: {
    profile: Company;
    className?: string;
}) {
    const [open, setOpen] = useState(false);

    return (
        <article
            className={`flex h-full w-full flex-col items-start ${className}`}
        >
            <div className="relative h-[245px] w-full shrink-0 rounded-t-[12px] border-x border-t border-solid border-[#e2e8f0] bg-white">
                {profile.image && (
                    <img
                        alt={`Imagen de ${profile.name}`}
                        src={profile.image}
                        loading="lazy"
                        decoding="async"
                        className="pointer-events-none absolute inset-0 size-full max-w-none rounded-t-[12px] object-contain p-4"
                    />
                )}
            </div>
            <div className="flex w-full flex-1 flex-col items-start gap-[23px] rounded-b-[12px] border-x border-b border-solid border-[#e2e8f0] bg-white p-[20px]">
                <div className="flex w-full flex-col items-start gap-[11px]">
                    <h3 className="text-trim line-clamp-2 min-h-[40px] w-full font-heading text-[16px] leading-[20px] font-bold text-[#0f172b]">
                        {profile.name}
                    </h3>
                    <p className="text-trim line-clamp-2 min-h-[42px] w-full font-arial text-[13px] leading-[21px] text-[#45556c]">
                        {profile.tagline}
                    </p>
                </div>
                <div className="flex w-full flex-col items-start gap-[23px]">
                    <p className="text-trim line-clamp-4 min-h-[78px] w-full font-arial text-[14px] leading-[19.5px] text-[#45556c]">
                        {profile.description}
                    </p>
                    <div className="flex items-center gap-[6px]">
                        <FillIcon
                            src="icon-location.svg"
                            className="size-[14px]"
                        />
                        <span className="text-trim font-arial text-[13px] leading-[20px] whitespace-nowrap text-[#62748e]">
                            {profile.location}
                        </span>
                    </div>
                </div>
                <div className="mt-auto flex w-full flex-col items-start gap-[15px]">
                    <HairLine src="divider-card.svg" />
                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        className={`group flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 bg-[#133260] px-4 text-white hover:bg-[#142743] hover:shadow-[0_6px_14px_rgba(19,50,96,0.14)] focus-visible:outline-[#133260] ${actionButtonClass}`}
                    >
                        <span className="text-trim text-[15px] leading-[22px] whitespace-nowrap">
                            Consultar perfil
                        </span>
                        <ArrowUpRight
                            aria-hidden="true"
                            size={16}
                            strokeWidth={1.75}
                            className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-none"
                        />
                    </button>
                </div>
            </div>
            <ProfileModal
                profile={profile}
                open={open}
                onOpenChange={setOpen}
            />
        </article>
    );
}
