import { Head, Link, useForm } from '@inertiajs/react';
import { Check } from 'lucide-react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { actionButtonClass } from '@/components/home/buttons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';

type PreRegistrationData = {
    registrant_type: 'person' | 'company';
    contact_name: string;
    company_name: string;
    business_sector: string;
    company_location: string;
    company_description: string;
    collaboration_interests: string[];
    website_url: string;
    social_media_url: string;
    review_consent: boolean;
    email: string;
    phone: string;
    message: string;
    consent: boolean;
};

const collaborationOptions = [
    { value: 'strategic_alliances', label: 'Alianzas estratégicas' },
    { value: 'suppliers', label: 'Proveedores o compras' },
    { value: 'clients', label: 'Clientes y ventas' },
    { value: 'joint_projects', label: 'Proyectos en conjunto' },
    { value: 'training', label: 'Capacitación y mentoría' },
];

const field =
    'h-12 w-full rounded-[8px] border border-[#cad5e2] bg-white px-4 font-arial text-[16px] text-[#0f172b]';
const label = 'font-arial text-[14px] font-bold text-[#314158]';

export default function PreRegistro({ submitted }: { submitted: boolean }) {
    const form = useForm<PreRegistrationData>({
        registrant_type: 'person',
        contact_name: '',
        company_name: '',
        business_sector: '',
        company_location: '',
        company_description: '',
        collaboration_interests: [],
        website_url: '',
        social_media_url: '',
        review_consent: false,
        email: '',
        phone: '',
        message: '',
        consent: false,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/pre-registro', {
            onSuccess: () => form.reset(),
        });
    }

    function toggleCollaborationInterest(value: string) {
        const selected = form.data.collaboration_interests;
        form.setData(
            'collaboration_interests',
            selected.includes(value)
                ? selected.filter((interest) => interest !== value)
                : [...selected, value],
        );
        form.clearErrors('collaboration_interests');
    }

    return (
        <>
            <Head title="Pre-registro" />
            <main className="min-w-0 bg-[#f8fafc] px-4 py-[70px] sm:px-6">
                <section
                    aria-labelledby="pre-registration-title"
                    className="mx-auto w-full max-w-[872px] rounded-[16px] border border-[#e2e8f0] bg-white px-5 py-8 sm:px-10 sm:py-12"
                >
                    <p className="font-arial text-[13px] font-bold tracking-[0.6px] text-[#133260] uppercase">
                        Primera etapa de Cilider
                    </p>
                    <h1
                        id="pre-registration-title"
                        className="mt-3 font-heading text-[30px] leading-[36px] font-extrabold tracking-[-0.75px] text-[#020618] sm:text-[34px]"
                    >
                        Déjanos tus datos
                    </h1>
                    <p className="mt-4 font-arial text-[15px] leading-6 text-[#45556c]">
                        Si te interesa formar parte de Cilider, completa este
                        formulario y nos pondremos en contacto contigo. Este
                        pre-registro no crea una cuenta ni publica tu perfil.
                    </p>

                    {submitted && (
                        <div
                            role="status"
                            className="mt-8 flex items-start gap-4 rounded-[8px] border border-[#86efac] bg-[#f0fdf4] px-5 py-6 text-[#166534] sm:px-6 sm:py-7"
                        >
                            <span className="mt-1 flex size-[25px] shrink-0 items-center justify-center rounded-full bg-[#16a34a] text-white">
                                <Check
                                    aria-hidden="true"
                                    size={17}
                                    strokeWidth={2.5}
                                />
                            </span>
                            <div>
                                <p className="font-heading text-[22px] leading-7 font-bold">
                                    Recibimos tus datos
                                </p>
                                <p className="mt-2 font-arial text-[16px] leading-6">
                                    Gracias por tu interés en Cilider. Tu
                                    solicitud quedó registrada para revisión y
                                    nos pondremos en contacto contigo.
                                </p>
                            </div>
                        </div>
                    )}

                    <form
                        onSubmit={submit}
                        noValidate
                        className="mt-8 space-y-6"
                    >
                        <fieldset>
                            <legend className="mb-3 font-arial text-[14px] font-bold text-[#45556c] uppercase">
                                Quiero participar como *
                            </legend>
                            <div className="grid gap-2 sm:grid-cols-2">
                                {(
                                    [
                                        ['person', 'Persona'],
                                        ['company', 'Empresa'],
                                    ] as const
                                ).map(([type, title]) => (
                                    <button
                                        key={type}
                                        type="button"
                                        aria-pressed={
                                            form.data.registrant_type === type
                                        }
                                        onClick={() =>
                                            form.setData(
                                                'registrant_type',
                                                type,
                                            )
                                        }
                                        className={`${actionButtonClass} min-h-12 px-4 text-[16px] focus-visible:outline-[#133260] ${
                                            form.data.registrant_type === type
                                                ? 'bg-[#133260] text-white hover:bg-[#142743] hover:shadow-[0_6px_14px_rgba(19,50,96,0.14)]'
                                                : 'bg-[#f1f5f9] text-[#314158] hover:bg-[#e4edf6]'
                                        }`}
                                    >
                                        {title}
                                    </button>
                                ))}
                            </div>
                            <InputError message={form.errors.registrant_type} />
                        </fieldset>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <label htmlFor="contact-name" className={label}>
                                    Nombre de contacto *
                                </label>
                                <Input
                                    id="contact-name"
                                    name="contact_name"
                                    autoComplete="name"
                                    value={form.data.contact_name}
                                    onChange={(event) =>
                                        form.setData(
                                            'contact_name',
                                            event.target.value,
                                        )
                                    }
                                    maxLength={120}
                                    aria-invalid={Boolean(
                                        form.errors.contact_name,
                                    )}
                                    className={field}
                                />
                                <InputError
                                    message={form.errors.contact_name}
                                />
                            </div>

                            <div className="grid gap-2">
                                <label htmlFor="email" className={label}>
                                    Correo electrónico *
                                </label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={form.data.email}
                                    onChange={(event) =>
                                        form.setData(
                                            'email',
                                            event.target.value,
                                        )
                                    }
                                    maxLength={255}
                                    aria-invalid={Boolean(form.errors.email)}
                                    className={field}
                                />
                                <InputError message={form.errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <label htmlFor="phone" className={label}>
                                    Teléfono *
                                </label>
                                <Input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel"
                                    placeholder="Ej. 33 1234 5678"
                                    value={form.data.phone}
                                    onChange={(event) =>
                                        form.setData(
                                            'phone',
                                            event.target.value,
                                        )
                                    }
                                    maxLength={30}
                                    aria-invalid={Boolean(form.errors.phone)}
                                    className={field}
                                />
                                <InputError message={form.errors.phone} />
                            </div>
                        </div>

                        {form.data.registrant_type === 'company' && (
                            <section
                                aria-labelledby="company-details-title"
                                className="space-y-6 border-t border-[#e2e8f0] pt-6"
                            >
                                <div>
                                    <h2
                                        id="company-details-title"
                                        className="font-heading text-[22px] leading-7 font-bold text-[#133260]"
                                    >
                                        Datos de la empresa
                                    </h2>
                                    <p className="mt-2 font-arial text-[14px] leading-6 text-[#45556c]">
                                        Completa los campos marcados con * para
                                        revisar tu solicitud.
                                    </p>
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div className="grid gap-2">
                                        <label
                                            htmlFor="company-name"
                                            className={label}
                                        >
                                            Nombre de la empresa *
                                        </label>
                                        <Input
                                            id="company-name"
                                            name="company_name"
                                            autoComplete="organization"
                                            required
                                            value={form.data.company_name}
                                            onChange={(event) =>
                                                form.setData(
                                                    'company_name',
                                                    event.target.value,
                                                )
                                            }
                                            maxLength={160}
                                            aria-invalid={Boolean(
                                                form.errors.company_name,
                                            )}
                                            className={field}
                                        />
                                        <InputError
                                            message={form.errors.company_name}
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <label
                                            htmlFor="business-sector"
                                            className={label}
                                        >
                                            Giro o actividad principal *
                                        </label>
                                        <Input
                                            id="business-sector"
                                            name="business_sector"
                                            placeholder="Ej. alimentos y bebidas"
                                            required
                                            value={form.data.business_sector}
                                            onChange={(event) =>
                                                form.setData(
                                                    'business_sector',
                                                    event.target.value,
                                                )
                                            }
                                            maxLength={120}
                                            aria-invalid={Boolean(
                                                form.errors.business_sector,
                                            )}
                                            className={field}
                                        />
                                        <InputError
                                            message={
                                                form.errors.business_sector
                                            }
                                        />
                                    </div>

                                    <div className="grid gap-2 sm:col-span-2">
                                        <label
                                            htmlFor="company-location"
                                            className={label}
                                        >
                                            Ubicación de la empresa *
                                        </label>
                                        <Input
                                            id="company-location"
                                            name="company_location"
                                            placeholder="Ciudad y estado"
                                            required
                                            value={form.data.company_location}
                                            onChange={(event) =>
                                                form.setData(
                                                    'company_location',
                                                    event.target.value,
                                                )
                                            }
                                            maxLength={160}
                                            aria-invalid={Boolean(
                                                form.errors.company_location,
                                            )}
                                            className={field}
                                        />
                                        <InputError
                                            message={
                                                form.errors.company_location
                                            }
                                        />
                                    </div>

                                    <div className="grid gap-2 sm:col-span-2">
                                        <label
                                            htmlFor="company-description"
                                            className={label}
                                        >
                                            Descripción de la empresa *
                                        </label>
                                        <textarea
                                            id="company-description"
                                            name="company_description"
                                            placeholder="Qué hace la empresa, qué ofrece y a quién atiende"
                                            required
                                            value={
                                                form.data.company_description
                                            }
                                            onChange={(event) =>
                                                form.setData(
                                                    'company_description',
                                                    event.target.value,
                                                )
                                            }
                                            maxLength={2000}
                                            rows={5}
                                            aria-invalid={Boolean(
                                                form.errors.company_description,
                                            )}
                                            className="w-full rounded-[8px] border border-[#cad5e2] bg-white px-4 py-3 font-arial text-[16px] leading-6 text-[#0f172b] aria-invalid:border-red-500"
                                        />
                                        <InputError
                                            message={
                                                form.errors.company_description
                                            }
                                        />
                                    </div>
                                </div>

                                <fieldset
                                    aria-invalid={Boolean(
                                        form.errors.collaboration_interests,
                                    )}
                                >
                                    <legend className={label}>
                                        Intereses de colaboración *
                                    </legend>
                                    <p className="mt-1 font-arial text-[14px] leading-6 text-[#45556c]">
                                        Marca al menos una opción.
                                    </p>
                                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                                        {collaborationOptions.map((option) => (
                                            <label
                                                key={option.value}
                                                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[8px] border border-[#cad5e2] bg-[#f8fafc] px-4 py-2 font-arial text-[14px] leading-5 text-[#314158]"
                                            >
                                                <input
                                                    type="checkbox"
                                                    name="collaboration_interests[]"
                                                    value={option.value}
                                                    checked={form.data.collaboration_interests.includes(
                                                        option.value,
                                                    )}
                                                    onChange={() =>
                                                        toggleCollaborationInterest(
                                                            option.value,
                                                        )
                                                    }
                                                    className="size-[18px] shrink-0 accent-[#133260]"
                                                />
                                                <span>{option.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                    <InputError
                                        message={
                                            form.errors.collaboration_interests
                                        }
                                        className="mt-2"
                                    />
                                </fieldset>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div className="grid gap-2">
                                        <label
                                            htmlFor="website-url"
                                            className={label}
                                        >
                                            Sitio web (opcional)
                                        </label>
                                        <Input
                                            id="website-url"
                                            name="website_url"
                                            type="url"
                                            inputMode="url"
                                            placeholder="https://miempresa.com"
                                            value={form.data.website_url}
                                            onChange={(event) =>
                                                form.setData(
                                                    'website_url',
                                                    event.target.value,
                                                )
                                            }
                                            maxLength={255}
                                            aria-invalid={Boolean(
                                                form.errors.website_url,
                                            )}
                                            className={field}
                                        />
                                        <InputError
                                            message={form.errors.website_url}
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <label
                                            htmlFor="social-media-url"
                                            className={label}
                                        >
                                            Enlace a red social (opcional)
                                        </label>
                                        <Input
                                            id="social-media-url"
                                            name="social_media_url"
                                            type="url"
                                            inputMode="url"
                                            placeholder="https://instagram.com/miempresa"
                                            value={form.data.social_media_url}
                                            onChange={(event) =>
                                                form.setData(
                                                    'social_media_url',
                                                    event.target.value,
                                                )
                                            }
                                            maxLength={255}
                                            aria-invalid={Boolean(
                                                form.errors.social_media_url,
                                            )}
                                            className={field}
                                        />
                                        <InputError
                                            message={
                                                form.errors.social_media_url
                                            }
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="flex cursor-pointer items-start gap-3 rounded-[8px] border border-[#f9d255] bg-[#fffdf6] px-3 py-[22px]">
                                        <input
                                            type="checkbox"
                                            name="review_consent"
                                            checked={form.data.review_consent}
                                            onChange={(event) => {
                                                form.setData(
                                                    'review_consent',
                                                    event.target.checked,
                                                );
                                                form.clearErrors(
                                                    'review_consent',
                                                );
                                            }}
                                            required
                                            aria-invalid={Boolean(
                                                form.errors.review_consent,
                                            )}
                                            className="peer sr-only"
                                        />
                                        {form.data.review_consent ? (
                                            <img
                                                src="/images/feedback/review-check.svg"
                                                alt=""
                                                width={25}
                                                height={25}
                                                className="shrink-0 rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-[#133260]"
                                            />
                                        ) : (
                                            <span className="size-[25px] shrink-0 rounded-full border-2 border-[#f9d255] bg-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#133260]" />
                                        )}
                                        <span className="font-arial text-[14px] leading-[22px] text-[#133260]">
                                            <strong>
                                                Autorizo la revisión de los
                                                datos de mi empresa
                                                (obligatorio).
                                            </strong>{' '}
                                            Cilider podrá revisar esta solicitud
                                            para evaluar mi interés en
                                            participar. Mis datos no se
                                            publicarán por enviar este
                                            formulario.
                                        </span>
                                    </label>
                                    <InputError
                                        message={form.errors.review_consent}
                                        className="mt-2"
                                    />
                                </div>
                            </section>
                        )}

                        <div className="grid gap-2">
                            <label htmlFor="message" className={label}>
                                {form.data.registrant_type === 'company'
                                    ? 'Otro comentario (opcional)'
                                    : 'Cuéntanos qué te interesa (opcional)'}
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={form.data.message}
                                onChange={(event) =>
                                    form.setData('message', event.target.value)
                                }
                                maxLength={1000}
                                rows={4}
                                aria-invalid={Boolean(form.errors.message)}
                                className="w-full rounded-[8px] border border-[#cad5e2] bg-white px-4 py-3 font-arial text-[16px] text-[#0f172b]"
                            />
                            <InputError message={form.errors.message} />
                        </div>

                        <div>
                            <label className="flex items-start gap-3 font-arial text-sm leading-6 text-[#45556c]">
                                <input
                                    type="checkbox"
                                    name="consent"
                                    checked={form.data.consent}
                                    onChange={(event) =>
                                        form.setData(
                                            'consent',
                                            event.target.checked,
                                        )
                                    }
                                    aria-invalid={Boolean(form.errors.consent)}
                                    className="mt-1 accent-[#133260]"
                                />
                                <span>
                                    Autorizo que Cilider use estos datos para
                                    contactarme sobre mi interés en participar.
                                    *
                                </span>
                            </label>
                            <p className="mt-2 font-arial text-sm leading-6 text-[#45556c]">
                                Consulta cómo usamos tus datos en el{' '}
                                <Link
                                    href="/aviso-de-privacidad"
                                    className="text-[#133260] underline"
                                >
                                    aviso de privacidad
                                </Link>
                                .
                            </p>
                            <InputError message={form.errors.consent} />
                        </div>

                        <div className="flex justify-end border-t border-[#e2e8f0] pt-6">
                            <Button
                                type="submit"
                                disabled={form.processing}
                                className={`${actionButtonClass} min-h-12 bg-[#133260] px-6 text-[16px] text-white hover:bg-[#142743] hover:shadow-[0_6px_14px_rgba(19,50,96,0.14)] focus-visible:outline-[#133260]`}
                            >
                                {form.processing && <Spinner />}
                                Enviar pre-registro
                            </Button>
                        </div>
                    </form>
                </section>
            </main>
        </>
    );
}
