import { OutlineButton } from './buttons';
import { companies } from '@/data/companies';
import { ProfileCard } from './profile-card';
import { SectionHeading } from './section-heading';

const featuredCompanies = companies
    .filter((company) => company.featured)
    .slice(0, 6);

export function FeaturedProfilesSection() {
    return (
        <section className="mx-auto flex w-full max-w-[1216px] flex-col gap-[77px]">
            <div className="flex flex-col items-start gap-[24px] lg:flex-row lg:items-end lg:justify-end lg:gap-[122px]">
                <SectionHeading
                    eyebrow="PERFILES DESTACADOS"
                    title="Detrás de cada empresa hay una historia."
                    className="min-w-px flex-1"
                >
                    Queremos comenzar reconociendo a las personas que, con su
                    trabajo, talento y esfuerzo, contribuyen al crecimiento de
                    nuestra comunidad.
                </SectionHeading>
                <OutlineButton
                    href="/directory"
                    className="px-[16px] py-[12px] text-[15px]"
                >
                    Consultar todos los perfiles
                </OutlineButton>
            </div>

            <div className="grid grid-cols-1 gap-x-[17px] gap-y-[22px] sm:grid-cols-2 lg:grid-cols-3">
                {featuredCompanies.map((profile) => (
                    <ProfileCard
                        key={profile.slug}
                        profile={profile}
                        className="min-h-[513px]"
                    />
                ))}
            </div>
        </section>
    );
}
