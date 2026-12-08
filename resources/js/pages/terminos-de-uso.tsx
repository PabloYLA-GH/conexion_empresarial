import { Head, Link } from '@inertiajs/react';

export default function TerminosDeUso() {
    return (
        <>
            <Head title="Términos de uso" />
            <main className="min-w-0 bg-[#f8fafc] px-4 py-[70px] sm:px-6">
                <article className="mx-auto w-full max-w-[872px] rounded-[16px] border border-[#e2e8f0] bg-white px-5 py-8 sm:px-10 sm:py-12">
                    <p className="font-arial text-[12px] font-bold tracking-[0.6px] text-[#133260] uppercase">
                        Información legal de Cilider
                    </p>
                    <h1 className="font-heading mt-3 text-[30px] leading-[36px] font-extrabold tracking-[-0.75px] text-[#020618] sm:text-[34px]">
                        Términos de uso
                    </h1>
                    <p className="font-arial mt-4 text-[15px] leading-6 text-[#45556c]">
                        Estos términos describen el uso del sitio de Cilider en
                        su primera etapa: consulta de contenido público,
                        directorio y pre-registro de personas interesadas.
                    </p>

                    <div className="font-arial mt-8 rounded-[8px] border border-[#cad5e2] bg-[#f8fafc] p-4 text-sm leading-6 text-[#314158]">
                        <strong>Versión preliminar.</strong> Estos términos
                        deben revisarse cuando se confirme la identidad legal
                        del operador y antes de habilitar nuevas funciones o
                        servicios.
                    </div>

                    <div className="font-arial mt-8 space-y-8 text-[15px] leading-7 text-[#45556c]">
                        <section>
                            <h2 className="font-heading mb-3 text-xl font-extrabold text-[#133260]">
                                Alcance del sitio
                            </h2>
                            <p>
                                Cilider presenta información sobre su comunidad,
                                un directorio empresarial y profesional, y un
                                formulario de pre-registro. En esta etapa no se
                                realizan compras, pagos ni contrataciones a
                                través del sitio.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-heading mb-3 text-xl font-extrabold text-[#133260]">
                                Directorio
                            </h2>
                            <p>
                                Los perfiles del directorio tienen fines
                                informativos. Los datos, productos y servicios
                                de cada empresa pueden cambiar; verifica la
                                información directamente con ella antes de tomar
                                una decisión o celebrar un acuerdo. Cilider
                                puede corregir o retirar información
                                desactualizada o que infrinja derechos de
                                terceros.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-heading mb-3 text-xl font-extrabold text-[#133260]">
                                Pre-registro
                            </h2>
                            <p>
                                Al enviar el formulario, debes proporcionar
                                información veraz y contar con autorización para
                                compartir los datos de otras personas, si los
                                incluyes. El pre-registro solo permite que
                                Cilider reciba tu interés y se comunique
                                contigo. No crea una cuenta, no incorpora
                                automáticamente una empresa al directorio y no
                                garantiza una respuesta o participación. El uso
                                de tus datos se explica en el{' '}
                                <Link
                                    className="text-[#133260] underline"
                                    href="/aviso-de-privacidad"
                                >
                                    aviso de privacidad
                                </Link>
                                .
                            </p>
                        </section>

                        <section>
                            <h2 className="font-heading mb-3 text-xl font-extrabold text-[#133260]">
                                Uso permitido y contenido
                            </h2>
                            <p>
                                Usa el sitio de forma lícita y evita intentar
                                alterar su funcionamiento o enviar contenido
                                engañoso, ofensivo o que afecte derechos de
                                terceros. Los textos, imágenes, logotipos y
                                marcas conservan los derechos de sus respectivos
                                titulares. Su presencia en el directorio no
                                concede permiso para reutilizarlos.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-heading mb-3 text-xl font-extrabold text-[#133260]">
                                Enlaces y cambios
                            </h2>
                            <p>
                                Si una ficha incluye enlaces externos, el
                                contenido y las condiciones de esos sitios
                                corresponden a sus responsables. Cilider puede
                                actualizar el contenido y estos términos; las
                                modificaciones se publicarán aquí. Para
                                solicitar una corrección o hacer una consulta,
                                escribe a{' '}
                                <a
                                    className="text-[#133260] underline"
                                    href="mailto:contacto@cilider.org"
                                >
                                    contacto@cilider.org
                                </a>
                                .
                            </p>
                        </section>
                    </div>
                </article>
            </main>
        </>
    );
}
