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
        category: 'Construcción',
        location: 'Sin confirmar',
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
            phone: 'Sin confirmar',
            email: 'Sin confirmar',
        },
        image: '/images/companies/luxury-acabados/cover.webp',
    },
    {
        slug: 'bamagro',
        featured: true,
        name: 'Bamagro',
        tagline: 'Innovación y soluciones para la nutrición y protección de los cultivos.',
        description: 'Bamagro S. de R.L. de C.V. es una empresa mexicana con más de 25 años de trayectoria en el desarrollo y fabricación de agroinsumos. Ofrece soluciones para la nutrición y protección de los cultivos, combinando innovación, calidad y respaldo técnico para contribuir al crecimiento y la productividad del campo mexicano.',
        category: 'Agricultura',
        location: 'Guadalajara, Jalisco, México',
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
            phone: 'Sin confirmar',
            email: 'Sin confirmar',
        },
        image: '/images/companies/bamagro/cover.webp',
    },
    {
        slug: 'la-casa-de-max-pizzas',
        featured: true,
        name: 'La Casa de Max Pizzas',
        tagline: 'Pizzas gigantes y hechas al gusto, con el sabor de un negocio familiar.',
        description: 'La Casa de Max Pizzas es un emprendimiento familiar que inició hace cinco años con fe en Dios y el compromiso de crecer día a día. Se dedica a preparar pizzas, incluidas pizzas gigantes y opciones hechas al gusto del cliente. Cuenta con servicio a domicilio y un pequeño comedor para disfrutar sus productos. Se ubica en Cañada Orquídeas 815 D, fraccionamiento Prados de la Cañada, Tonalá, Jalisco.',
        category: 'Alimentos y bebidas',
        location: 'Tonalá, Jalisco, México',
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
            email: 'Sin confirmar',
        },
        image: '/images/companies/la-casa-de-max-pizzas/cover.webp',
    },
    {
        slug: 'operbett',
        featured: true,
        name: 'OPERBETT',
        tagline: 'Más que soporte, somos tu partner tecnológico.',
        description: 'OPERBETT es una empresa de tecnología, telecomunicaciones y asesoría en software empresarial con más de 14 años de experiencia. Brinda soluciones para empresas, despachos contables y organizaciones que buscan optimizar sus operaciones, fortalecer su infraestructura y proteger su información. Su portafolio integra licenciamiento de software, soporte técnico, desarrollo de software a la medida, soluciones de conectividad, seguridad electrónica, respaldo de información y servicios en la nube.',
        category: 'Tecnología',
        location: 'Guadalajara, Jalisco, México',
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
            phone: 'Sin confirmar',
            email: 'Sin confirmar',
        },
        image: '/images/companies/operbett/cover.webp',
    },
    {
        slug: 'plaga-cero',
        featured: true,
        name: 'Plaga Cero',
        tagline: 'Control y eliminación de plagas para espacios residenciales y comerciales.',
        description: 'Plaga Cero se especializa en la exterminación y el control de plagas, con un enfoque en identificar y eliminar los focos de infestación. Atiende casas habitación, restaurantes, bodegas, locales y terrenos, ofreciendo asesoría y supervisión continua para contribuir al cuidado de las instalaciones y al control de plagas.',
        category: 'Servicios empresariales',
        location: 'Sin confirmar',
        products: [
            'Control de cucarachas y chinches',
            'Control de garrapatas',
            'Control de moscas y zancudos',
            'Control de alacranes',
            'Asesoría y supervisión en control de plagas',
        ],
        collaboration: {
            title: 'Alianzas para el cuidado de instalaciones',
            text: 'Oportunidad de colaborar con restaurantes, administradores de inmuebles, empresas de mantenimiento, comercios y operadores de bodegas en acciones de control y prevención de plagas.',
        },
        contact: {
            phone: '+523310274403',
            email: 'Sin confirmar',
        },
        image: '/images/companies/plaga-cero/cover.webp',
    },
    {
        slug: 'dose-and-pack',
        featured: true,
        name: 'Dose and Pack',
        tagline: 'Optimizando procesos de empaque.',
        description: 'Dose and Pack es una empresa del sector de tecnología y desarrollo industrial, orientada a la optimización de procesos de empaque. Su enfoque se vincula con la mejora de los procesos industriales y las necesidades de las empresas que buscan fortalecer sus operaciones de empaque.',
        category: 'Industria y manufactura',
        location: 'Sin confirmar',
        products: [
            'Tecnología y desarrollo industrial',
            'Optimización de procesos de empaque',
        ],
        collaboration: {
            title: 'Alianzas en tecnología y procesos industriales',
            text: 'Oportunidad de conectar con fabricantes, empresas de empaque y proveedores de tecnología industrial para explorar proyectos de mejora de procesos.',
        },
        contact: {
            phone: 'Sin confirmar',
            email: 'Sin confirmar',
        },
        image: '/images/companies/dose-and-pack/cover.webp',
    },
    {
        slug: 'trj',
        featured: true,
        name: 'TRJ Toldos y Stands',
        tagline: 'Instalación de toldos y stands para todo tipo de eventos.',
        description: 'TRJ Toldos y Stands, bajo el nombre fiscal proporcionado de María Isabel Rodríguez Jiménez, se dedica a la instalación de toldos y stands para diferentes tipos de eventos. Su actividad se enfoca en acondicionar espacios con estas estructuras de acuerdo con las necesidades de cada evento.',
        category: 'Servicios empresariales',
        location: 'Sin confirmar',
        products: [
            'Instalación de toldos',
            'Instalación de stands',
            'Montaje de toldos y stands para eventos',
        ],
        collaboration: {
            title: 'Alianzas para eventos y exposiciones',
            text: 'Oportunidad de colaborar con organizadores de eventos, recintos, agencias y empresas que requieran toldos o stands para sus actividades.',
        },
        contact: {
            phone: 'Sin confirmar',
            email: 'Sin confirmar',
        },
        image: '/images/companies/trj/cover.webp',
    },
    {
        slug: 'sabromar',
        featured: true,
        name: 'Sabromar',
        tagline: 'Pesca, procesamiento y distribución de productos pesqueros.',
        description: 'Sabromar, cuya razón social es Delgado Abarca Limitada, participa en el sector pesquero mediante actividades de pesca, recepción de productos, procesamiento en planta y distribución nacional. Su actividad también incluye la exportación de productos pesqueros a Estados Unidos.',
        category: 'Pesca y acuicultura',
        location: 'Sin confirmar',
        products: [
            'Pesca',
            'Recepción de productos pesqueros',
            'Procesamiento en planta',
            'Distribución nacional de productos pesqueros',
            'Exportación a Estados Unidos',
        ],
        collaboration: {
            title: 'Alianzas en la cadena de suministro pesquera',
            text: 'Oportunidad de conectar con distribuidores, comercializadores, compradores internacionales y empresas de logística vinculadas a productos pesqueros.',
        },
        contact: {
            phone: 'Sin confirmar',
            email: 'Sin confirmar',
        },
        image: '/images/companies/sabromar/cover.webp',
    },
    {
        slug: 'chupigurt',
        featured: true,
        name: 'Chupigurt',
        tagline: 'Cremosidad y sabor en productos lácteos.',
        description: 'Chupigurt, cuya razón social es Chupigurt2019 CA, es una empresa dedicada a la fabricación y comercialización de productos lácteos. Su identidad de marca destaca la cremosidad y el sabor como elementos centrales de su propuesta.',
        category: 'Alimentos y bebidas',
        location: 'Sin confirmar',
        products: [
            'Fabricación de productos lácteos',
            'Comercialización de productos lácteos',
        ],
        collaboration: {
            title: 'Alianzas en comercialización de productos lácteos',
            text: 'Oportunidad de colaborar con proveedores de materias primas, distribuidores, comercios y empresas del sector alimentario para explorar canales de comercialización.',
        },
        contact: {
            phone: 'Sin confirmar',
            email: 'Sin confirmar',
        },
        image: '/images/companies/chupigurt/cover.webp',
    },
    {
        slug: 'ha-piscinas',
        featured: true,
        name: 'HA Piscinas',
        tagline: 'Venta, instalación y mantenimiento de albercas a la medida de cada proyecto.',
        description: 'HA Piscinas S. de R.L. de C.V. es una empresa mexicana dedicada a la venta e instalación de albercas, equipos y accesorios, así como a su diseño y mantenimiento. Ofrece soluciones completas para hogares, desarrollos residenciales y constructoras, con un enfoque en calidad, seguridad y atención personalizada en cada obra.',
        category: 'Construcción',
        location: 'México',
        products: [
            'Venta de albercas',
            'Diseño e instalación de albercas',
            'Equipos y accesorios para albercas',
            'Mantenimiento de albercas',
        ],
        collaboration: {
            title: 'Alianzas en proyectos residenciales y de construcción',
            text: 'Oportunidad de colaborar con constructoras, arquitectos y desarrolladores residenciales en proyectos de diseño, instalación y mantenimiento de albercas.',
        },
        contact: {
            phone: 'Sin confirmar',
            email: 'Sin confirmar',
        },
        image: '/images/companies/ha-piscinas/cover.webp',
    },
    {
        slug: 'elab-technology',
        featured: true,
        name: 'ELAB Technology',
        tagline: 'Domótica y automatización para hogares y negocios inteligentes.',
        description: 'ELAB Technology es una empresa mexicana dedicada a la domótica y automatización de casas inteligentes, dirigida por Luis Antonio Salas Granados, CEO. Integra soluciones de iluminación, audio y video, conectividad, seguridad y energía solar para hogares y negocios. Atiende la Ciudad de México y su área metropolitana. Sitio web: https://elabtechnology.mx/',
        category: 'Tecnología',
        location: 'México',
        products: [
            'Control de iluminación, audio y video',
            'Redes y cableado estructurado',
            'Control de acceso',
            'CCTV y videovigilancia',
            'Sistemas fotovoltaicos',
        ],
        collaboration: {
            title: 'Alianzas en automatización e integración tecnológica',
            text: 'Oportunidad de colaborar con arquitectos, constructoras, desarrolladores inmobiliarios e integradores tecnológicos en proyectos de automatización, conectividad, seguridad y energía solar.',
        },
        contact: {
            phone: '+525656730178',
            email: 'luis.cce@gmail.com',
        },
        image: '/images/companies/elab-technology/cover.webp',
    },
    {
        slug: 'simbiosis-agricola',
        featured: true,
        name: 'Simbiosis Agrícola',
        tagline: 'Impulsando la agricultura del futuro.',
        description: 'Simbiosis Agrícola es una empresa mexicana especializada en sistemas de riego agrícola y energías renovables para el sector agropecuario. Fundada en 2008 por Roberto Campos Cruz en Tochtepec, Puebla, cuenta con 18 años de experiencia y presencia comercial en Puebla, Veracruz, Oaxaca y Yucatán.',
        category: 'Agricultura',
        location: 'Tochtepec, Puebla, México',
        products: [
            'Sistemas de riego agrícola',
            'Soluciones de energías renovables para el sector agrícola',
        ],
        collaboration: {
            title: 'Alianzas para el desarrollo agrícola',
            text: 'Oportunidad de conectar con productores agrícolas, empresas agroindustriales y proveedores de tecnología de riego y energías renovables para proyectos del sector.',
        },
        contact: {
            phone: 'Sin confirmar',
            email: 'Sin confirmar',
        },
        image: '/images/companies/simbiosis-agricola/cover.webp',
    },
    {
        slug: 'pan-d-oro',
        featured: true,
        name: "Pan D'Oro",
        tagline: 'Panadería gourmet. Alta panadería hecha a mano.',
        description: "Pan D'Oro es una panadería gourmet especializada en alta panadería, con piezas artesanales elaboradas con técnica, ingredientes de calidad y atención al detalle. Además de atender a sus clientes en sus puntos de venta, abastece a numerosas cafeterías de reconocimiento que confían en sus productos para ofrecer pan de primer nivel.",
        category: 'Alimentos y bebidas',
        location: 'Sin confirmar',
        products: [
            'Panadería gourmet',
            'Pan artesanal',
            'Venta de pan en puntos de venta',
            'Suministro de pan a cafeterías',
        ],
        collaboration: {
            title: 'Alianzas en el sector gastronómico',
            text: 'Oportunidad de colaborar con cafeterías, restaurantes y establecimientos gastronómicos interesados en incorporar productos de panadería artesanal a su oferta.',
        },
        contact: {
            phone: 'Sin confirmar',
            email: 'Sin confirmar',
        },
        image: '/images/companies/pan-d-oro/cover.webp',
    },
];
