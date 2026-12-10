import { Head, Link } from '@inertiajs/react';
import { directory } from '@/routes';

export default function Welcome() {
    return (
        <>
            <Head title="Bienvenido" />
            <main className="mx-auto flex min-h-[60vh] w-full max-w-[1216px] flex-col justify-center gap-6 px-[18px] py-20">
                <p className="font-heading text-sm font-bold tracking-widest text-[#133260] uppercase">
                    Cilider
                </p>
                <h1 className="font-heading text-5xl font-extrabold tracking-tight text-[#0f172b]">
                    Bienvenido a Cilider
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-[#45556c]">
                    Un espacio para conocer personas, negocios y oportunidades
                    de nuestra comunidad.
                </p>
                <Link
                    href={directory()}
                    className="w-fit rounded-[8px] bg-[#133260] px-6 py-3 text-sm font-bold text-white"
                >
                    Explorar directorio
                </Link>
            </main>
        </>
    );
}
