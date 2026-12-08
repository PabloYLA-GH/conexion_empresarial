import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';

type PreRegistrationData = {
    registrant_type: 'person' | 'company';
    contact_name: string;
    company_name: string;
    email: string;
    phone: string;
    message: string;
    consent: boolean;
};

const field =
    'h-11 w-full rounded-[8px] border border-[#cad5e2] bg-white px-4 font-arial text-[14px] text-[#0f172b]';
const label = 'font-arial text-[12px] font-bold text-[#314158]';

export default function PreRegistro({ submitted }: { submitted: boolean }) {
    const form = useForm<PreRegistrationData>({
        registrant_type: 'person',
        contact_name: '',
        company_name: '',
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

    return (
        <>
            <Head title="Pre-registro" />
            <main className="min-w-0 bg-[#f8fafc] px-4 py-[70px] sm:px-6">
                <section
                    aria-labelledby="pre-registration-title"
                    className="mx-auto w-full max-w-[872px] rounded-[16px] border border-[#e2e8f0] bg-white px-5 py-8 sm:px-10 sm:py-12"
                >
                    <p className="font-arial text-[12px] font-bold tracking-[0.6px] text-[#133260] uppercase">
                        Primera etapa de Cilider
                    </p>
                    <h1
                        id="pre-registration-title"
                        className="font-heading mt-3 text-[30px] leading-[36px] font-extrabold tracking-[-0.75px] text-[#020618] sm:text-[34px]"
                    >
                        Déjanos tus datos
                    </h1>
                    <p className="font-arial mt-4 text-[15px] leading-6 text-[#45556c]">
                        Si te interesa formar parte de Cilider, completa este
                        formulario y nos pondremos en contacto contigo. Este
                        pre-registro no crea una cuenta ni publica tu perfil.
                    </p>

                    {submitted && (
                        <div
                            role="status"
                            className="font-arial mt-6 rounded-[8px] border border-[#bcf2d7] bg-[#effcf5] p-4 text-sm text-[#133260]"
                        >
                            Recibimos tus datos. Gracias por tu interés en
                            Cilider.
                        </div>
                    )}

                    <form
                        onSubmit={submit}
                        noValidate
                        className="mt-8 space-y-6"
                    >
                        <fieldset>
                            <legend className="font-arial mb-3 text-[12px] font-bold text-[#45556c] uppercase">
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
                                        className={
                                            form.data.registrant_type === type
                                                ? 'font-arial min-h-11 rounded-[8px] bg-[#133260] px-4 text-sm font-bold text-white'
                                                : 'font-arial min-h-11 rounded-[8px] bg-[#f1f5f9] px-4 text-sm font-bold text-[#314158]'
                                        }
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

                            {form.data.registrant_type === 'company' && (
                                <div className="grid gap-2">
                                    <label
                                        htmlFor="company-name"
                                        className={label}
                                    >
                                        Nombre de la empresa (opcional)
                                    </label>
                                    <Input
                                        id="company-name"
                                        name="company_name"
                                        autoComplete="organization"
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
                            )}
                        </div>

                        <div className="grid gap-2">
                            <label htmlFor="message" className={label}>
                                Cuéntanos qué te interesa (opcional)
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
                                className="font-arial w-full rounded-[8px] border border-[#cad5e2] bg-white px-4 py-3 text-[14px] text-[#0f172b]"
                            />
                            <InputError message={form.errors.message} />
                        </div>

                        <div>
                            <label className="font-arial flex items-start gap-3 text-sm leading-6 text-[#45556c]">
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
                            <InputError message={form.errors.consent} />
                        </div>

                        <div className="flex justify-end border-t border-[#e2e8f0] pt-6">
                            <Button
                                type="submit"
                                disabled={form.processing}
                                className="font-heading rounded-[8px] bg-[#133260] px-6 font-extrabold text-white hover:bg-[#1c4c88]"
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
