# ✨ Portafolio Personal — Josefa Roca

Portafolio web interactivo diseñado y desarrollado para presentar mis proyectos, formación académica, certificaciones, logros y stack tecnológico, con una estética editorial cálida y animaciones fluidas.

[![Ver Demo](https://img.shields.io/badge/Demo_en_vivo-Vercel-544915?style=for-the-badge&logo=vercel&logoColor=EBC2B9)](https://portafolio-acme-0be4.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-JosefaRoca-EBC2B9?style=for-the-badge&logo=github&logoColor=544915)](https://github.com/JosefaRoca)

🔗 **Sitio desplegado:** [https://portafolio-acme-0be4.vercel.app/](https://portafolio-alpha-cyan-49.vercel.app/)

---

## 🎨 Características principales

- **Pantalla de bienvenida interactiva (`WelcomeHero`):** Entrada dinámica con efecto máquina de escribir en bucle infinito que despliega la navegación y el contenido principal al ingresar.
- **Identidad visual personalizada:** Paleta basada en oliva profundo (`#544915`) y rosa empolvado (`#EBC2B9`), tipografías editoriales (*Playfair Display* y *Pinyon Script*), efecto *glassmorphism* y fondo animado de estrellas.
- **Tarjetas interactivas:** Sección de estudios y certificaciones con transiciones suaves al pasar el cursor (*hover reveal*).
- **Navegación adaptable:** Barra fija translúcida con desplazamiento suave (*smooth scroll*) y menú hamburguesa animado para dispositivos móviles.

---

## 📑 Secciones incluidas

1. **Bienvenida:** Presentación inicial animada.
2. **Sobre mí:** Encabezado personal y perfil.
3. **Proyectos:** Muestra de trabajos y desarrollos destacados.
4. **Estudios, Certificaciones y Logros:** Tarjetas interactivas con formación académica y reconocimientos.
5. **Tecnologías y Contacto:** Stack técnico y canales directos de contacto.

---

## 🛠️ Tecnologías utilizadas

- **React** — Construcción de la interfaz por componentes.
- **Tailwind CSS** — Estilos utilitarios y diseño responsivo.
- **Framer Motion** — Animaciones de entrada, salida (`AnimatePresence`) y transiciones.
- **Lucide React** — Iconografía minimalista.
- **Vercel** — Despliegue continuo y alojamiento.

---

## 📂 Estructura del proyecto

```text
src/
├── components/
│   ├── BrandIcons.jsx         # Íconos de marcas y redes
│   ├── CredentialsSection.jsx # Estudios, certificaciones y logros
│   ├── Navbar.jsx             # Barra de navegación responsiva
│   ├── PersonalHeader.jsx     # Sección "Sobre mí"
│   ├── ProjectsSection.jsx    # Galería de proyectos
│   ├── StackAndContact.jsx    # Tecnologías y contacto
│   ├── StarBackground.jsx     # Fondo animado de estrellas
│   └── WelcomeHero.jsx        # Pantalla de bienvenida
├── App.jsx                    # Orquestación principal y estado de entrada
└── index.css                  # Variables CSS, paleta, animaciones y estilos base
```

---

## 🚀 Instalación y ejecución local

1. Clona este repositorio:
   ```bash
   git clone [https://github.com/JosefaRoca/TU-REPOSITORIO.git](https://github.com/JosefaRoca/TU-REPOSITORIO.git)
   ```
2. Entra a la carpeta del proyecto:
   ```bash
   cd TU-REPOSITORIO
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Para generar la versión de producción:
   ```bash
   npm run build
   ```

---

## 📬 Contacto

Desarrollado por **Josefa Roca** — [GitHub](https://github.com/JosefaRoca) | [Portafolio en vivo](https://portafolio-alpha-cyan-49.vercel.app/)
