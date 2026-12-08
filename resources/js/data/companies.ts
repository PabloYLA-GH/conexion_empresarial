export type Company = {
    slug: string;
    featured: boolean;
    name: string;
    tagline: string;
    description: string;
    category: string;
    location: string;
    products: string[];
    collaboration: { title: string; text: string };
    contact: { phone: string; email: string };
    image: string | null;
};

// CILIDER - Conexión Empresarial.
// Las imágenes se guardan en public/images/companies/<slug>/cover.webp.
// Los textos de colaboración son propuestas editoriales, pendientes de confirmación.
// No se incluyen datos de contacto no proporcionados o no confirmados.
export const companies: Company[] = [
    {
        slug: 'luxury-acabados',
        featured: true,
        name: 'Luxury Acabados',
        tagline: 'Lujo en cada espacio. Acabados y remodelación en general.',
        description: 'Luxury Acabados participa en proyectos de remodelación y acabados con recubrimientos de porcelana, mármol y granito, así como trabajos especializados en pintura y plafones. Se adapta a las necesidades de cada proyecto, cuidando la calidad y el detalle en cada espacio. Atiende proyectos de diferentes escalas, desde residencias y desarrollos habitacionales hasta edificios y obras de gran dimensión.',
        category: 'Construcción y remodelación',
        location: 'Ubicación por confirmar',
        products: [
            'Recubrimientos de porcelana',
            'Recubrimientos de mármol y granito',
            'Pintura',
            'Instalación de plafones',
            'Remodelación en general',
        ],
        collaboration: {
            title: 'Alianzas en construcción y remodelación',
            text: 'Oportunidad de establecer alianzas con arquitectos, constructoras, desarrolladores inmobiliarios y profesionales del diseño de interiores para proyectos de acabados y remodelación.',
        },
        contact: {
            phone: 'No disponible',
            email: 'No disponible',
        },
        image: '/images/companies/luxury-acabados/cover.webp',
    },
    {
        slug: 'bamagro',
        featured: true,
        name: 'Bamagro',
        tagline: 'Innovación y soluciones para la nutrición y protección de los cultivos.',
        description: 'Bamagro S. de R.L. de C.V. es una empresa mexicana con más de 25 años de trayectoria en el desarrollo y fabricación de agroinsumos. Ofrece soluciones para la nutrición y protección de los cultivos, combinando innovación, calidad y respaldo técnico para contribuir al crecimiento y la productividad del campo mexicano.',
        category: 'Agricultura y agroinsumos',
        location: 'México',
        products: [
            'Desarrollo y fabricación de agroinsumos',
            'Soluciones para la nutrición de cultivos',
            'Soluciones para la protección de cultivos',
            'Respaldo técnico agrícola',
        ],
        collaboration: {
            title: 'Alianzas para el sector agrícola',
            text: 'Oportunidad de conectar con productores agrícolas, distribuidores de agroinsumos y empresas del sector agroalimentario para impulsar la productividad y fortalecer las cadenas de suministro.',
        },
        contact: {
            phone: 'No disponible',
            email: 'No disponible',
        },
        image: '/images/companies/bamagro/cover.webp',
    },
    {
        slug: 'la-casa-de-max-pizzas',
        featured: true,
        name: 'La Casa de Max Pizzas',
        tagline: 'Pizzas gigantes y hechas al gusto, con el sabor de un negocio familiar.',
        description: 'La Casa de Max Pizzas es un emprendimiento familiar que inició hace cinco años con fe en Dios y el compromiso de crecer día a día. Se dedica a preparar pizzas, incluidas pizzas gigantes y opciones hechas al gusto del cliente. Cuenta con servicio a domicilio y un pequeño comedor para disfrutar sus productos. Se ubica en Cañada Orquídeas 815 D, fraccionamiento Prados de la Cañada, Tonalá, Jalisco.',
        category: 'Gastronomía y alimentos',
        location: 'Tonalá, Jalisco',
        products: [
            'Pizzas',
            'Pizzas gigantes',
            'Pizzas personalizadas al gusto del cliente',
            'Servicio a domicilio',
            'Consumo en comedor',
        ],
        collaboration: {
            title: 'Colaboraciones con negocios locales',
            text: 'Oportunidad de conectar con proveedores de alimentos, comercios locales y empresas interesadas en pedidos grupales o colaboraciones comerciales.',
        },
        contact: {
            phone: '+523324933519',
            email: 'No disponible',
        },
        image: '/images/companies/la-casa-de-max-pizzas/cover.webp',
    },
    {
        slug: 'cafe-haret',
        featured: true,
        name: 'Café Haret',
        tagline: 'Alimentos, bebidas y soluciones integrales para el sector gastronómico.',
        description: 'Comercializadora Haret de Occidente, S.A. de C.V., operando bajo la marca Café Haret, es una empresa mexicana dedicada a la industria de alimentos, bebidas no alcohólicas y servicios gastronómicos. Su actividad abarca el suministro de materias primas, la industrialización, la comercialización al mayoreo y menudeo y la operación de establecimientos de consumo. Su objeto social contempla también franquicias, servicios de comedor y organización de eventos.',
        category: 'Alimentos y servicios gastronómicos',
        location: 'México',
        products: [
            'Comercialización y distribución de alimentos',
            'Comercialización de bebidas no alcohólicas',
            'Operación gastronómica y franquicias',
            'Servicios de comedor y eventos',
            'Suministro de materias primas y servicios de producción',
        ],
        collaboration: {
            title: 'Alianzas en gastronomía y cadena de suministro',
            text: 'Oportunidad de conectar con proveedores, distribuidores, establecimientos gastronómicos y empresas interesadas en servicios alimentarios y proyectos de comercialización.',
        },
        contact: {
            phone: 'No disponible',
            email: 'No disponible',
        },
        image: '/images/companies/cafe-haret/cover.webp',
    },
    {
        slug: 'operbett',
        featured: true,
        name: 'OPERBETT',
        tagline: 'Más que soporte, somos tu partner tecnológico.',
        description: 'OPERBETT es una empresa de tecnología, telecomunicaciones y asesoría en software empresarial con más de 14 años de experiencia. Brinda soluciones para empresas, despachos contables y organizaciones que buscan optimizar sus operaciones, fortalecer su infraestructura y proteger su información. Su portafolio integra licenciamiento de software, soporte técnico, desarrollo de software a la medida, soluciones de conectividad, seguridad electrónica, respaldo de información y servicios en la nube.',
        category: 'Tecnología y telecomunicaciones',
        location: 'Guadalajara, Jalisco',
        products: [
            'Licenciamiento y asesoría CONTPAQi',
            'Licencias Microsoft, Kaspersky y TSplus',
            'Soporte técnico empresarial',
            'Desarrollo de software a la medida',
            'Telefonía IP, redes y cableado estructurado',
            'Videovigilancia CCTV, alarmas y control de acceso',
            'Servidores NAS, respaldos y servicios en la nube',
            'Soluciones de protección eléctrica UPS',
        ],
        collaboration: {
            title: 'Alianzas tecnológicas y transformación digital',
            text: 'Oportunidad de colaborar con empresas, despachos contables, proveedores tecnológicos y organizaciones interesadas en digitalizar procesos, fortalecer su infraestructura tecnológica e implementar soluciones de software y telecomunicaciones.',
        },
        contact: {
            phone: 'No disponible',
            email: 'No disponible',
        },
        image: '/images/companies/operbett/cover.webp',
    },
];
