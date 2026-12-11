import { register } from '@/routes';
import { IMG } from './glyph';
import { OutlineButton, PrimaryButton } from './buttons';
import { Eyebrow } from './section-heading';

export function HeroSection() {
    return (
        <section className="visual-hero relative isolate mx-auto mt-[24px] flex w-full max-w-[1216px] flex-col items-start gap-[29px] px-[18px] xl:mt-[70px] xl:min-h-[371px] xl:flex-row xl:items-center xl:gap-[68px] xl:px-0">
            <div className="visual-hero-media group relative order-first h-[250px] w-full overflow-hidden rounded-[20px] bg-[#e2e8f0] xl:order-last xl:h-[371px] xl:min-w-px xl:flex-1">
                <img
                    alt="Personas de la comunidad trabajando en equipo en un espacio de coworking"
                    src={`${IMG}/hero.png`}
                    className="pointer-events-none absolute inset-0 size-full max-w-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#142743]/15 via-transparent to-white/10"
                />
            </div>
            <div className="flex w-full flex-col items-start gap-[47px] xl:min-w-px xl:flex-1">
                <div className="flex w-full flex-col items-start gap-[28px]">
                    <Eyebrow>Ecosistema digital de vinculación</Eyebrow>
                    <div className="flex w-full flex-col items-start gap-[36px]">
                        <h1 className="hero-enter hero-enter--title w-full font-heading text-[clamp(32px,10vw,40px)] leading-[1.1] font-extrabold tracking-[-1px] text-[#020618] text-trim xl:text-[56px] xl:leading-[60.48px] xl:tracking-[-1.4px]">
                            <span className="text-[#133260]">Conecta.</span>
                            <br />
                            Emprende.Crece.
                        </h1>
                        <p className="hero-enter hero-enter--description w-full font-arial text-[16px] leading-[24px] text-[#45556c] text-trim xl:text-[18px] xl:leading-[29.25px]">
                            Encuentra empresas, emprendedores y profesionistas
                            de nuestra comunidad. Compra local, colabora y
                            accede a capacitación, recursos y programas de
                            apoyo.
                        </p>
                    </div>
                </div>
                <div className="hero-enter hero-enter--actions flex w-full flex-col gap-[9px] sm:flex-row sm:items-center">
                    <PrimaryButton
                        href="/directory"
                        className="flex w-full items-center justify-center px-[24px] py-[18.5px] sm:w-auto"
                    >
                        Explorar directorio
                    </PrimaryButton>
                    <OutlineButton
                        href={register()}
                        className="flex w-full items-center justify-center px-[24px] py-[18.5px] text-[14px] sm:w-auto"
                    >
                        Forma parte de la comunidad
                    </OutlineButton>
                </div>
            </div>
        </section>
    );
}
