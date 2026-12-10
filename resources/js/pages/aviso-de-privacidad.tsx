import { Head } from '@inertiajs/react';

export default function AvisoDePrivacidad() {
    return (
        <>
            <Head title="Aviso de privacidad" />
            <main className="min-w-0 bg-[#f8fafc] px-4 py-[70px] sm:px-6">
                <article className="mx-auto w-full max-w-[872px] rounded-[16px] border border-[#e2e8f0] bg-white px-5 py-8 sm:px-10 sm:py-12">
                    <p className="font-arial text-[12px] font-bold tracking-[0.6px] text-[#133260] uppercase">
                        Información legal de Cilider
                    </p>
                    <h1 className="mt-3 font-heading text-[30px] leading-[36px] font-extrabold tracking-[-0.75px] text-[#020618] sm:text-[34px]">
                        Aviso de privacidad
                    </h1>
                    <p className="mt-4 font-arial text-[15px] leading-6 text-[#45556c]">
                        Este aviso explica cómo se usan los datos que compartes
                        mediante el pre-registro de Cilider durante esta primera
                        etapa de la plataforma.
                    </p>

                    <div className="mt-8 rounded-[8px] border border-[#cad5e2] bg-[#f8fafc] p-4 font-arial text-sm leading-6 text-[#314158]">
                        <strong>Versión preliminar.</strong> Antes de considerar
                        definitivo este aviso, debe incorporarse el nombre o
                        razón social y domicilio de la persona responsable del
                        tratamiento, además de confirmar los plazos de
                        conservación y los proveedores que intervienen.
                    </div>

                    <div className="mt-8 space-y-8 font-arial text-[15px] leading-7 text-[#45556c]">
                        <section>
                            <h2 className="mb-3 font-heading text-xl font-extrabold text-[#133260]">
                                Responsable y contacto
                            </h2>
                            <p>
                                Cilider es el nombre público de esta plataforma.
                                La identidad legal y el domicilio de quien
                                responde por el tratamiento de los datos están
                                pendientes de confirmación. Para consultas
                                relacionadas con privacidad, escribe a{' '}
                                <a
                                    className="text-[#133260] underline"
                                    href="mailto:contacto@cilider.org"
                                >
                                    contacto@cilider.org
                                </a>
                                .
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-3 font-heading text-xl font-extrabold text-[#133260]">
                                Datos que recibimos
                            </h2>
                            <p>
                                En el pre-registro solicitamos el tipo de
                                interesado (persona o empresa), nombre de
                                contacto, correo electrónico y teléfono. Si
                                participas como empresa, solicitamos su nombre,
                                giro, ubicación, descripción e intereses de
                                colaboración. Puedes agregar un sitio web, el
                                enlace a una red social y un mensaje opcional.
                                También registramos la fecha de tus
                                autorizaciones de contacto y, en el caso de
                                empresas, de revisión de la solicitud. No
                                solicitamos datos sensibles en este formulario;
                                evita incluirlos en los campos de texto libre.
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-3 font-heading text-xl font-extrabold text-[#133260]">
                                Finalidad del uso
                            </h2>
                            <p>
                                Usamos estos datos para recibir tu solicitud,
                                identificar tu interés en participar, revisar
                                los datos proporcionados por empresas y
                                comunicarnos contigo al respecto. Enviar el
                                formulario no crea una cuenta ni publica tus
                                datos en el directorio. Si más adelante se
                                proponen otros usos, se informarán antes de
                                aplicarlos y se solicitará autorización cuando
                                corresponda.
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-3 font-heading text-xl font-extrabold text-[#133260]">
                                Conservación y acceso
                            </h2>
                            <p>
                                Los datos se conservarán durante el tiempo
                                necesario para atender el interés manifestado y
                                cumplir las obligaciones legales aplicables. El
                                plazo concreto está pendiente de confirmación.
                                El acceso se limita a quienes gestionan el
                                pre-registro y a los proveedores tecnológicos
                                necesarios para operar la plataforma, bajo las
                                medidas que correspondan. No vendemos los datos
                                del pre-registro.
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-3 font-heading text-xl font-extrabold text-[#133260]">
                                Tus opciones y derechos
                            </h2>
                            <p>
                                Puedes solicitar el acceso, rectificación,
                                cancelación u oposición al tratamiento de tus
                                datos (derechos ARCO), limitar su uso o
                                divulgación y revocar tu autorización de
                                contacto. Envía tu solicitud a{' '}
                                <a
                                    className="text-[#133260] underline"
                                    href="mailto:contacto@cilider.org"
                                >
                                    contacto@cilider.org
                                </a>
                                , indicando tu nombre, un medio para responderte
                                y el derecho que deseas ejercer. Podremos pedir
                                información adicional para verificar tu
                                identidad y atenderemos la solicitud conforme a
                                los plazos legales aplicables.
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-3 font-heading text-xl font-extrabold text-[#133260]">
                                Cambios al aviso
                            </h2>
                            <p>
                                Cualquier actualización de este aviso se
                                publicará en esta misma página. Si un cambio
                                requiere una autorización adicional, se
                                solicitará por el medio de contacto que nos
                                proporcionaste.
                            </p>
                        </section>
                    </div>
                </article>
            </main>
        </>
    );
}
