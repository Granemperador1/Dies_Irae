<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Curso;
use App\Models\Leccion;

class LeccionesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $cursos = Curso::all();
        
        foreach ($cursos as $curso) {
            $this->crearLeccionesParaCurso($curso);
        }
        
        $this->command->info('Lecciones creadas exitosamente para todos los cursos!');
    }
    
    private function crearLeccionesParaCurso($curso)
    {
        $leccionesPorCurso = [
            'Introducción a la Programación Web' => [
                [
                    'titulo' => 'Fundamentos de HTML y CSS',
                    'descripcion' => 'Aprende los conceptos básicos de HTML y CSS para crear páginas web estáticas.',
                    'contenido' => 'En esta lección aprenderás los fundamentos de HTML para estructurar contenido web y CSS para dar estilo a tus páginas. Cubriremos elementos básicos, selectores, propiedades de estilo y layouts responsivos.',
                    'duracion' => 90,
                    'orden' => 1
                ],
                [
                    'titulo' => 'JavaScript Básico y DOM',
                    'descripcion' => 'Introducción a JavaScript y manipulación del DOM para crear interactividad.',
                    'contenido' => 'Exploraremos los conceptos fundamentales de JavaScript, incluyendo variables, funciones, eventos y cómo manipular el DOM para crear páginas web interactivas.',
                    'duracion' => 120,
                    'orden' => 2
                ]
            ],
            'Desarrollo de Aplicaciones Móviles con React Native' => [
                [
                    'titulo' => 'Configuración del Entorno de Desarrollo',
                    'descripcion' => 'Prepara tu entorno de desarrollo para React Native y crea tu primera aplicación.',
                    'contenido' => 'Aprenderás a configurar Node.js, React Native CLI, Android Studio y Xcode. Crearemos tu primera aplicación "Hello World" y entenderemos la estructura básica de un proyecto React Native.

**Contenido Principal:**
• Instalación de Node.js y npm
• Configuración de React Native CLI
• Instalación de Android Studio y Xcode
• Creación del primer proyecto React Native
• Estructura de carpetas y archivos

**Recursos Complementarios:**
🎥 **Video: "Instalación Completa de React Native"** (25 min)
🎥 **Video: "Tu Primera App en React Native"** (15 min)
📖 **Guía: "Troubleshooting Común en React Native"**
🛠️ **Template: Proyecto Base React Native**
📱 **Ejemplos: Apps de Referencia**

**Herramientas que Instalarás:**
• Node.js y npm
• React Native CLI
• Android Studio (para Android)
• Xcode (para iOS)
• VS Code con extensiones

**Actividades Prácticas:**
1. Configurar el entorno en tu computadora
2. Crear una app "Hello World"
3. Ejecutar la app en emulador y dispositivo físico

**Problemas Comunes y Soluciones:**
• Error de permisos en Android
• Configuración de variables de entorno
• Problemas con Metro bundler

**Evaluación:**
• Crear y ejecutar una app básica
• Documentar el proceso de instalación',
                    'duracion' => 60,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Componentes Básicos y Navegación',
                    'descripcion' => 'Explora los componentes fundamentales de React Native y sistemas de navegación.',
                    'contenido' => 'Estudiaremos los componentes básicos como View, Text, Image, ScrollView y TouchableOpacity. También implementaremos navegación entre pantallas usando React Navigation.

**Contenido Principal:**
• Componentes básicos: View, Text, Image
• Componentes de entrada: TextInput, Button
• Componentes de navegación: ScrollView, FlatList
• React Navigation: Stack Navigator
• Navegación entre pantallas

**Recursos Complementarios:**
🎥 **Video: "Componentes Básicos de React Native"** (20 min)
🎥 **Video: "Implementando Navegación"** (18 min)
📖 **Documentación: React Native Components**
🛠️ **CodeSandbox: Ejemplos Interactivos**
📱 **Proyecto: App de Navegación Completa**

**Componentes que Aprenderás:**
• View: Contenedor básico
• Text: Mostrar texto
• Image: Mostrar imágenes
• ScrollView: Scroll vertical
• FlatList: Listas optimizadas
• TouchableOpacity: Botones

**Navegación:**
• Stack Navigator
• Tab Navigator
• Drawer Navigator
• Navegación con parámetros

**Proyecto Práctico:**
Crear una app con 3 pantallas:
1. Pantalla de inicio
2. Lista de productos
3. Detalle de producto

**Evaluación:**
• Crear una app con navegación completa
• Implementar 5 componentes diferentes',
                    'duracion' => 90,
                    'orden' => 2
                ]
            ],
            'Machine Learning para Principiantes' => [
                [
                    'titulo' => 'Conceptos Fundamentales de ML',
                    'descripcion' => 'Introducción a los conceptos básicos y tipos de aprendizaje automático.',
                    'contenido' => 'Exploraremos qué es el machine learning, los diferentes tipos (supervisado, no supervisado, por refuerzo), y casos de uso reales. También veremos el flujo típico de un proyecto de ML.',
                    'duracion' => 75,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Preparación de Datos y EDA',
                    'descripcion' => 'Aprende a preparar y explorar datos para machine learning.',
                    'contenido' => 'Cubriremos técnicas de limpieza de datos, manejo de valores faltantes, normalización, y análisis exploratorio de datos (EDA) usando Python y bibliotecas como pandas y matplotlib.',
                    'duracion' => 90,
                    'orden' => 2
                ]
            ],
            'Diseño UX/UI Avanzado' => [
                [
                    'titulo' => 'Principios de Diseño y Psicología',
                    'descripcion' => 'Fundamentos de diseño centrado en el usuario y principios psicológicos.',
                    'contenido' => 'Estudiaremos los principios fundamentales del diseño UX, incluyendo la psicología del color, tipografía, jerarquía visual, y cómo estos elementos afectan la experiencia del usuario.

**Contenido Principal:**
• Psicología del color y su impacto en las emociones
• Tipografía y legibilidad en interfaces digitales
• Jerarquía visual y principios de Gestalt
• Psicología cognitiva aplicada al diseño

**Recursos Complementarios:**
🎥 **Video: "Psicología del Color en UX Design"** (15 min)
📖 **Artículo: "Los 7 Principios de Gestalt en Diseño"**
🛠️ **Herramienta: Color Wheel para Paletas de Colores**
📊 **Ejercicio Práctico: Análisis de Interfaces Existentes**

**Actividades Interactivas:**
1. Crear una paleta de colores para una app de salud
2. Analizar la tipografía de 3 apps populares
3. Identificar principios de Gestalt en interfaces reales

**Evaluación:**
• Quiz de 10 preguntas sobre principios de diseño
• Proyecto: Rediseño de una interfaz existente',
                    'duracion' => 80,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Prototipado y Testing de Usabilidad',
                    'descripcion' => 'Técnicas de prototipado rápido y métodos de testing de usabilidad.',
                    'contenido' => 'Aprenderás a crear prototipos de baja y alta fidelidad, realizar tests de usabilidad, y analizar feedback de usuarios para iterar y mejorar tus diseños.

**Contenido Principal:**
• Prototipado de baja fidelidad (sketches, wireframes)
• Prototipado de alta fidelidad (Figma, Sketch, Adobe XD)
• Métodos de testing de usabilidad
• Análisis de datos de usuario

**Recursos Complementarios:**
🎥 **Video: "Prototipado Rápido con Figma"** (20 min)
🎥 **Video: "Conducting Usability Tests"** (12 min)
📖 **Guía: "10 Errores Comunes en Testing de UX"**
🛠️ **Template: Plan de Testing de Usabilidad**
📱 **Ejemplos: Prototipos de Apps Exitosas**

**Herramientas que Aprenderás:**
• Figma para prototipado colaborativo
• Maze para testing remoto
• Hotjar para análisis de comportamiento
• UserTesting para feedback en tiempo real

**Proyecto Final:**
Crear un prototipo completo de una app y realizar un test de usabilidad con 5 usuarios.',
                    'duracion' => 100,
                    'orden' => 2
                ]
            ],
            'Python para Ciencia de Datos' => [
                [
                    'titulo' => 'Introducción a Python y Pandas',
                    'descripcion' => 'Fundamentos de Python y manipulación de datos con Pandas.',
                    'contenido' => 'Comenzaremos con los conceptos básicos de Python, luego nos enfocaremos en Pandas para manipulación y análisis de datos. Cubriremos DataFrames, Series, y operaciones básicas de datos.',
                    'duracion' => 90,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Visualización de Datos con Matplotlib y Seaborn',
                    'descripcion' => 'Creación de gráficos y visualizaciones efectivas para análisis de datos.',
                    'contenido' => 'Aprenderás a crear diferentes tipos de gráficos, personalizar visualizaciones, y comunicar insights de datos de manera efectiva usando Matplotlib y Seaborn.',
                    'duracion' => 75,
                    'orden' => 2
                ]
            ],
            'Marketing Digital para Emprendedores' => [
                [
                    'titulo' => 'Estrategias de Marketing Digital',
                    'descripcion' => 'Fundamentos del marketing digital y canales principales.',
                    'contenido' => 'Exploraremos las estrategias fundamentales del marketing digital, incluyendo SEO, SEM, redes sociales, email marketing y content marketing. También veremos cómo medir el ROI.',
                    'duracion' => 85,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Analytics y Optimización de Conversión',
                    'descripcion' => 'Herramientas de analytics y técnicas de optimización de conversión.',
                    'contenido' => 'Aprenderás a usar Google Analytics, herramientas de heat mapping, A/B testing, y técnicas de optimización de conversión para mejorar el rendimiento de tus campañas.',
                    'duracion' => 95,
                    'orden' => 2
                ]
            ],
            'Desarrollo Backend con Node.js' => [
                [
                    'titulo' => 'Fundamentos de Node.js y Express',
                    'descripcion' => 'Introducción a Node.js, Express y creación de APIs REST.',
                    'contenido' => 'Comenzaremos con los conceptos básicos de Node.js, el event loop, y crearemos APIs REST usando Express. También cubriremos middleware, routing y manejo de errores.',
                    'duracion' => 100,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Bases de Datos y Autenticación',
                    'descripcion' => 'Integración con bases de datos y sistemas de autenticación.',
                    'contenido' => 'Aprenderás a integrar MongoDB y MySQL con Node.js, implementar autenticación JWT, y crear sistemas de autorización. También cubriremos validación de datos y seguridad.',
                    'duracion' => 110,
                    'orden' => 2
                ]
            ],
            'Fotografía Digital Profesional' => [
                [
                    'titulo' => 'Fundamentos de Composición y Luz',
                    'descripcion' => 'Principios de composición fotográfica y manejo de la luz.',
                    'contenido' => 'Estudiaremos la regla de los tercios, líneas guía, simetría, y cómo la luz afecta la fotografía. Aprenderás a leer la luz natural y artificial para crear imágenes impactantes.',
                    'duracion' => 70,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Edición Digital con Lightroom y Photoshop',
                    'descripcion' => 'Técnicas de edición y post-procesamiento de fotografías.',
                    'contenido' => 'Aprenderás flujos de trabajo en Lightroom para edición básica, y técnicas avanzadas en Photoshop para retoque y composición. También cubriremos exportación y preparación para diferentes medios.',
                    'duracion' => 90,
                    'orden' => 2
                ]
            ],
            'Blockchain y Criptomonedas' => [
                [
                    'titulo' => 'Fundamentos de Blockchain',
                    'descripcion' => 'Conceptos básicos de blockchain, criptografía y descentralización.',
                    'contenido' => 'Exploraremos qué es blockchain, cómo funciona la criptografía, el concepto de descentralización, y los diferentes tipos de blockchains (públicas, privadas, híbridas).',
                    'duracion' => 80,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Smart Contracts y DeFi',
                    'descripcion' => 'Desarrollo de smart contracts y conceptos de finanzas descentralizadas.',
                    'contenido' => 'Aprenderás a escribir smart contracts básicos en Solidity, entender DeFi (lending, yield farming, DEX), y explorar casos de uso reales de blockchain más allá de las criptomonedas.',
                    'duracion' => 100,
                    'orden' => 2
                ]
            ],
            'Inglés para Negocios' => [
                [
                    'titulo' => 'Comunicación Empresarial en Inglés',
                    'descripcion' => 'Vocabulario y expresiones para comunicación profesional en inglés.',
                    'contenido' => 'Aprenderás vocabulario específico para reuniones, presentaciones, emails profesionales, y networking. Practicaremos conversaciones reales en contextos empresariales.',
                    'duracion' => 60,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Negociación y Presentaciones',
                    'descripcion' => 'Técnicas de negociación y habilidades de presentación en inglés.',
                    'contenido' => 'Desarrollaremos habilidades para negociar en inglés, hacer presentaciones efectivas, y manejar objeciones. También cubriremos lenguaje corporal y comunicación intercultural.',
                    'duracion' => 75,
                    'orden' => 2
                ]
            ],
            'Gestión de Proyectos Ágiles' => [
                [
                    'titulo' => 'Metodologías Ágiles y Scrum',
                    'descripcion' => 'Fundamentos de Scrum, Kanban y otras metodologías ágiles.',
                    'contenido' => 'Exploraremos los principios ágiles, roles en Scrum, ceremonias, y herramientas. Aprenderás a crear user stories, estimar esfuerzo, y manejar backlogs de producto.',
                    'duracion' => 85,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Herramientas y Gestión de Equipos',
                    'descripcion' => 'Herramientas de gestión de proyectos y liderazgo de equipos ágiles.',
                    'contenido' => 'Cubriremos herramientas como Jira, Trello, y Slack. También aprenderemos técnicas de facilitación, resolución de conflictos, y cómo crear equipos de alto rendimiento.',
                    'duracion' => 90,
                    'orden' => 2
                ]
            ],
            'Cocina Internacional' => [
                [
                    'titulo' => 'Técnicas Básicas de Cocina',
                    'descripcion' => 'Fundamentos de cocina y técnicas de preparación internacional.',
                    'contenido' => 'Aprenderás técnicas básicas como corte de verduras, métodos de cocción, preparación de salsas madre, y fundamentos de pastelería. Cubriremos técnicas de diferentes culturas culinarias.',
                    'duracion' => 120,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Cocina Asiática y Mediterránea',
                    'descripcion' => 'Especialización en cocina asiática y mediterránea.',
                    'contenido' => 'Exploraremos ingredientes, técnicas y recetas de cocina japonesa, tailandesa, italiana y griega. Aprenderás sobre fermentación, umami, y balance de sabores.',
                    'duracion' => 100,
                    'orden' => 2
                ]
            ],
            'Yoga y Meditación' => [
                [
                    'titulo' => 'Fundamentos del Yoga',
                    'descripcion' => 'Introducción a las posturas básicas y filosofía del yoga.',
                    'contenido' => 'Aprenderás posturas fundamentales (asanas), técnicas de respiración (pranayama), y la filosofía del yoga. Cubriremos diferentes estilos y cómo adaptar la práctica a diferentes niveles.',
                    'duracion' => 60,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Meditación y Mindfulness',
                    'descripcion' => 'Técnicas de meditación y prácticas de mindfulness.',
                    'contenido' => 'Exploraremos diferentes técnicas de meditación, mindfulness en la vida diaria, y cómo integrar estas prácticas para reducir estrés y mejorar el bienestar mental.',
                    'duracion' => 45,
                    'orden' => 2
                ]
            ],
            'Álgebra Fundamental' => [
                [
                    'titulo' => 'Ecuaciones Lineales y Sistemas',
                    'descripcion' => 'Resolución de ecuaciones lineales y sistemas de ecuaciones.',
                    'contenido' => 'Aprenderás a resolver ecuaciones lineales, sistemas de ecuaciones lineales usando métodos de sustitución, eliminación y matrices. También cubriremos aplicaciones prácticas.

**Contenido Principal:**
• Ecuaciones lineales de primer grado
• Sistemas de ecuaciones lineales (2x2 y 3x3)
• Métodos de resolución: sustitución, eliminación, matrices
• Aplicaciones en problemas reales

**Recursos Complementarios:**
🎥 **Video: "Resolución de Sistemas de Ecuaciones"** (18 min)
🎥 **Video: "Aplicaciones Prácticas del Álgebra"** (12 min)
📖 **Artículo: "Historia del Álgebra y su Evolución"**
🛠️ **Calculadora Online: Solucionador de Sistemas**
📊 **Ejercicios Interactivos: 50 problemas resueltos**

**Actividades Prácticas:**
1. Resolver 10 sistemas de ecuaciones paso a paso
2. Crear problemas reales usando álgebra
3. Simulación: Balance de una empresa usando ecuaciones

**Herramientas Digitales:**
• GeoGebra para visualización gráfica
• Wolfram Alpha para verificación de resultados
• Khan Academy para práctica adicional

**Evaluación:**
• Quiz de 15 preguntas sobre ecuaciones lineales
• Proyecto: Modelado matemático de un problema real',
                    'duracion' => 90,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Funciones y Gráficas',
                    'descripcion' => 'Conceptos de funciones, dominio, rango y representación gráfica.',
                    'contenido' => 'Estudiaremos diferentes tipos de funciones (lineales, cuadráticas, exponenciales), sus propiedades, y cómo graficarlas. También aprenderemos a interpretar gráficas en contextos reales.

**Contenido Principal:**
• Concepto de función y notación funcional
• Dominio y rango de funciones
• Funciones lineales: y = mx + b
• Funciones cuadráticas: y = ax² + bx + c
• Funciones exponenciales y logarítmicas

**Recursos Complementarios:**
🎥 **Video: "Gráficas de Funciones con GeoGebra"** (15 min)
🎥 **Video: "Interpretación de Gráficas en Contextos Reales"** (10 min)
📖 **Guía: "Tipos de Funciones y sus Aplicaciones"**
🛠️ **App Interactiva: Constructor de Gráficas**
📱 **Ejemplos: Gráficas en Economía y Ciencias**

**Actividades Interactivas:**
1. Crear gráficas de funciones usando software
2. Analizar gráficas de fenómenos naturales
3. Proyecto: Modelado de crecimiento poblacional

**Aplicaciones Reales:**
• Economía: Curvas de oferta y demanda
• Física: Movimiento rectilíneo uniforme
• Biología: Crecimiento de poblaciones
• Ingeniería: Optimización de procesos

**Evaluación:**
• Crear 5 gráficas de diferentes tipos de funciones
• Análisis de gráficas en contextos reales',
                    'duracion' => 75,
                    'orden' => 2
                ]
            ],
            'Programación en C++: Buenas Prácticas' => [
                [
                    'titulo' => 'Fundamentos de C++ y POO',
                    'descripcion' => 'Conceptos básicos de C++ y programación orientada a objetos.',
                    'contenido' => 'Comenzaremos con sintaxis básica, tipos de datos, control de flujo, y luego introduciremos clases, objetos, herencia y polimorfismo. También cubriremos manejo de memoria.',
                    'duracion' => 100,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Templates y STL',
                    'descripcion' => 'Templates, Standard Template Library y buenas prácticas.',
                    'contenido' => 'Aprenderás a usar templates, contenedores STL (vector, map, set), algoritmos, y buenas prácticas para escribir código C++ eficiente y mantenible.',
                    'duracion' => 85,
                    'orden' => 2
                ]
            ],
            'Lógica Matemática y Razonamiento' => [
                [
                    'titulo' => 'Lógica Proposicional',
                    'descripcion' => 'Fundamentos de lógica proposicional y razonamiento deductivo.',
                    'contenido' => 'Estudiaremos proposiciones, conectivos lógicos, tablas de verdad, y métodos de demostración. Aprenderás a construir argumentos válidos y detectar falacias lógicas.',
                    'duracion' => 80,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Lógica de Predicados y Cuantificadores',
                    'descripcion' => 'Lógica de primer orden, cuantificadores y razonamiento matemático.',
                    'contenido' => 'Exploraremos predicados, cuantificadores universales y existenciales, y cómo aplicar la lógica en matemáticas y ciencias de la computación.',
                    'duracion' => 90,
                    'orden' => 2
                ]
            ],
            'Desarrollo Web Full Stack con React y Node.js' => [
                [
                    'titulo' => 'Frontend con React y Hooks',
                    'descripcion' => 'Desarrollo de interfaces modernas con React y hooks.',
                    'contenido' => 'Aprenderás a crear componentes funcionales, usar hooks (useState, useEffect, useContext), y manejar estado y efectos secundarios en aplicaciones React modernas.',
                    'duracion' => 110,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Backend con Node.js y APIs REST',
                    'descripcion' => 'Desarrollo de APIs REST con Node.js, Express y bases de datos.',
                    'contenido' => 'Crearemos APIs REST completas, integraremos bases de datos, implementaremos autenticación, y conectaremos frontend y backend para crear aplicaciones full stack.',
                    'duracion' => 120,
                    'orden' => 2
                ]
            ],
            'Inteligencia Artificial y Machine Learning Avanzado' => [
                [
                    'titulo' => 'Algoritmos de ML Avanzados',
                    'descripcion' => 'Algoritmos de machine learning avanzados y optimización.',
                    'contenido' => 'Exploraremos algoritmos como Random Forest, SVM, redes neuronales, y técnicas de optimización de hiperparámetros. También cubriremos validación cruzada y ensemble methods.',
                    'duracion' => 100,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Deep Learning y Redes Neuronales',
                    'descripcion' => 'Conceptos de deep learning y implementación de redes neuronales.',
                    'contenido' => 'Aprenderás arquitecturas de redes neuronales, backpropagation, regularización, y frameworks como TensorFlow y PyTorch. También cubriremos transfer learning.',
                    'duracion' => 110,
                    'orden' => 2
                ]
            ],
            'Ciberseguridad y Hacking Ético' => [
                [
                    'titulo' => 'Fundamentos de Ciberseguridad',
                    'descripcion' => 'Conceptos básicos de seguridad informática y amenazas.',
                    'contenido' => 'Exploraremos tipos de amenazas, vectores de ataque, y principios de seguridad. Aprenderás sobre malware, phishing, y técnicas de defensa básicas.',
                    'duracion' => 85,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Pentesting y Auditoría de Seguridad',
                    'descripcion' => 'Técnicas de penetration testing y auditoría de sistemas.',
                    'contenido' => 'Aprenderás metodologías de pentesting, herramientas como Nmap y Metasploit, y cómo realizar auditorías de seguridad éticas para identificar vulnerabilidades.',
                    'duracion' => 95,
                    'orden' => 2
                ]
            ],
            'Desarrollo de Videojuegos con Unity' => [
                [
                    'titulo' => 'Introducción a Unity y C#',
                    'descripcion' => 'Fundamentos de Unity, interfaz y programación en C#.',
                    'contenido' => 'Comenzaremos con la interfaz de Unity, conceptos básicos de C#, y creación de scripts. Aprenderás a manejar GameObjects, componentes, y eventos básicos.',
                    'duracion' => 90,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Mecánicas de Juego y Física',
                    'descripcion' => 'Implementación de mecánicas de juego y sistemas de física.',
                    'contenido' => 'Exploraremos sistemas de física, colisiones, animaciones, y mecánicas de juego como movimiento de personajes, sistemas de salud, y gestión de niveles.',
                    'duracion' => 100,
                    'orden' => 2
                ]
            ],
            'Data Science y Análisis de Datos' => [
                [
                    'titulo' => 'Análisis Exploratorio de Datos',
                    'descripcion' => 'Técnicas de EDA y limpieza de datos para análisis.',
                    'contenido' => 'Aprenderás técnicas de limpieza de datos, análisis exploratorio, detección de outliers, y preparación de datos para machine learning usando Python y pandas.',
                    'duracion' => 85,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Modelado Estadístico y ML',
                    'descripcion' => 'Aplicación de modelos estadísticos y machine learning.',
                    'contenido' => 'Exploraremos modelos de regresión, clasificación, clustering, y técnicas de evaluación de modelos. También cubriremos interpretabilidad y comunicación de resultados.',
                    'duracion' => 95,
                    'orden' => 2
                ]
            ],
            'Desarrollo de Apps Móviles Nativas' => [
                [
                    'titulo' => 'Desarrollo iOS con Swift',
                    'descripcion' => 'Fundamentos de desarrollo iOS y programación en Swift.',
                    'contenido' => 'Aprenderás Swift, UIKit, navegación, y patrones de diseño iOS. Crearemos apps nativas para iPhone con interfaces nativas y funcionalidades básicas.',
                    'duracion' => 100,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Desarrollo Android con Kotlin',
                    'descripcion' => 'Desarrollo de aplicaciones Android nativas con Kotlin.',
                    'contenido' => 'Exploraremos Kotlin, Android SDK, Activities, Fragments, y Material Design. Crearemos apps Android con funcionalidades nativas y optimización de rendimiento.',
                    'duracion' => 110,
                    'orden' => 2
                ]
            ],
            'Cloud Computing y DevOps' => [
                [
                    'titulo' => 'Fundamentos de Cloud Computing',
                    'descripcion' => 'Conceptos de cloud computing y servicios principales.',
                    'contenido' => 'Exploraremos IaaS, PaaS, SaaS, y servicios de AWS, Azure y Google Cloud. Aprenderás sobre escalabilidad, alta disponibilidad, y arquitecturas cloud.',
                    'duracion' => 80,
                    'orden' => 1
                ],
                [
                    'titulo' => 'DevOps y CI/CD',
                    'descripcion' => 'Prácticas DevOps, automatización y pipelines de CI/CD.',
                    'contenido' => 'Aprenderás sobre contenedores (Docker), orquestación (Kubernetes), automatización con Jenkins/GitHub Actions, y cómo implementar pipelines de integración y despliegue continuo.',
                    'duracion' => 90,
                    'orden' => 2
                ]
            ],
            'Diseño de Experiencia de Usuario (UX/UI)' => [
                [
                    'titulo' => 'Investigación de Usuarios y Personas',
                    'descripcion' => 'Métodos de investigación de usuarios y creación de personas.',
                    'contenido' => 'Aprenderás técnicas de investigación cualitativa y cuantitativa, creación de personas, user journey mapping, y cómo usar insights de usuarios para informar el diseño.',
                    'duracion' => 75,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Diseño de Interfaces y Prototipado',
                    'descripcion' => 'Creación de interfaces efectivas y prototipado avanzado.',
                    'contenido' => 'Exploraremos principios de diseño de interfaces, herramientas de prototipado (Figma, Sketch), y técnicas de testing de usabilidad para validar diseños.',
                    'duracion' => 85,
                    'orden' => 2
                ]
            ],
            'Programación en Python Avanzado' => [
                [
                    'titulo' => 'Programación Funcional y Decoradores',
                    'descripcion' => 'Conceptos avanzados de Python: programación funcional y decoradores.',
                    'contenido' => 'Exploraremos funciones de orden superior, lambdas, decoradores, context managers, y generadores. Aprenderás técnicas avanzadas para escribir código Python más elegante y eficiente.',
                    'duracion' => 90,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Concurrencia y Asincronía',
                    'descripcion' => 'Programación concurrente y asíncrona en Python.',
                    'contenido' => 'Aprenderás sobre threading, multiprocessing, asyncio, y cómo manejar operaciones concurrentes y asíncronas para mejorar el rendimiento de tus aplicaciones Python.',
                    'duracion' => 100,
                    'orden' => 2
                ]
            ],
            'Desarrollo de Software Empresarial' => [
                [
                    'titulo' => 'Arquitecturas de Software',
                    'descripcion' => 'Patrones de arquitectura y diseño de software empresarial.',
                    'contenido' => 'Exploraremos patrones arquitectónicos como MVC, MVVM, Clean Architecture, y microservicios. Aprenderás a diseñar sistemas escalables y mantenibles.',
                    'duracion' => 95,
                    'orden' => 1
                ],
                [
                    'titulo' => 'Testing y Calidad de Código',
                    'descripcion' => 'Prácticas de testing, refactoring y mantenimiento de código.',
                    'contenido' => 'Aprenderás testing unitario, de integración y end-to-end, TDD, refactoring, y herramientas de análisis de código. También cubriremos CI/CD y DevOps.',
                    'duracion' => 85,
                    'orden' => 2
                ]
            ]
        ];
        
        $lecciones = $leccionesPorCurso[$curso->titulo] ?? [
            [
                'titulo' => 'Introducción al Curso',
                'descripcion' => 'Bienvenida y presentación de los objetivos del curso.',
                'contenido' => 'En esta primera lección conocerás los objetivos del curso, la metodología de trabajo, y los recursos disponibles para tu aprendizaje.',
                'duracion' => 45,
                'orden' => 1
            ],
            [
                'titulo' => 'Conceptos Fundamentales',
                'descripcion' => 'Fundamentos y conceptos básicos de la materia.',
                'contenido' => 'Exploraremos los conceptos fundamentales necesarios para comprender los temas avanzados del curso.',
                'duracion' => 60,
                'orden' => 2
            ]
        ];
        
        foreach ($lecciones as $leccionData) {
            Leccion::create([
                'titulo' => $leccionData['titulo'],
                'descripcion' => $leccionData['descripcion'],
                'contenido' => $leccionData['contenido'],
                'duracion' => $leccionData['duracion'],
                'orden' => $leccionData['orden'],
                'curso_id' => $curso->id,
                'estado' => 'activo'
            ]);
        }
    }
} 