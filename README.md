# 📱 Mi App Personal - React Native

Aplicación móvil de portfolio personal desarrollada con React Native, TypeScript y TailwindCSS (NativeWind).

## 📋 Características

- ✅ **Sección Perfil**: Avatar clickeable, nombre, título, contacto y biografía
- ✅ **Modal Interactivo**: Toca el avatar para ver la imagen en tamaño completo
- ✅ **Animaciones**: Transiciones suaves con fade effect
- ✅ **Sección Habilidades**: Lista de 8 habilidades con emojis
- ✅ **Sección Proyectos**: 4 proyectos con descripción y tags
- ✅ **TypeScript**: Tipado completo en todos los componentes
- ✅ **TailwindCSS**: Estilos con NativeWind
- ✅ **Componentes Reutilizables**: SkillCard y ProjectCard
- ✅ **Estado Local**: Manejo de estado con React Hooks (useState)

## 🛠️ Tecnologías Utilizadas

- React Native 0.81.5
- Expo ~54.0.23
- TypeScript ~5.9.2
- NativeWind 2.0.11
- TailwindCSS 3.3.2

## 📂 Estructura del Proyecto

```
mi-app-miguel-rubiano/
├── App.tsx                    # Componente principal con modal de avatar
├── components/
│   ├── SkillCard.tsx         # Card para habilidades
│   └── ProjectCard.tsx       # Card para proyectos
├── assets/
│   └── icon-Miguel-Rubiano.jpg  # Avatar personal
├── babel.config.js           # Configuración Babel + NativeWind
├── tailwind.config.js        # Configuración TailwindCSS
├── tsconfig.json             # Configuración TypeScript
├── nativewind-env.d.ts       # Tipos NativeWind
└── package.json              # Dependencias
```

## 🚀 Instalación y Configuración

### Requisitos Previos

- Node.js (v16 o superior)
- npm o yarn
- Expo Go app (en tu dispositivo móvil)
- Android Studio (para emulador Android) o Xcode (para iOS)

### Paso 1: Clonar o Descargar el Proyecto

```bash
cd mi-app-miguel-rubiano
```

### Paso 2: Instalar Dependencias

```bash
npm install
```

### Paso 3: Verificar Versiones Críticas

Asegúrate de que estas dependencias estén instaladas con las versiones correctas:

```bash
npm install --save-exact tailwindcss@3.3.2 nativewind@2.0.11
```

### Paso 4: Limpiar Caché e Iniciar
# para descartar algun error guardado en el Caché

```bash
npx expo start -c
```

## 📱 Ejecutar la Aplicación

### En Dispositivo Físico (Recomendado)

1. Instala **Expo Go** desde:
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent) (Android)
   - [App Store](https://apps.apple.com/app/expo-go/id982107779) (iOS)

2. Escanea el código QR que aparece en la terminal con:
   - **Android**: App Expo Go
   - **iOS**: Cámara del iPhone

### En Emulador Android

```bash
npm run android
```

### En Simulador iOS (solo macOS)

```bash
npm run ios
```

### En Navegador Web

```bash
npm run web
```

## 🔧 Solución de Problemas

### Error: "Cannot find module 'nativewind/babel'"
# aveces surge el error ya por tema de compativilidad de versiones
```bash
npm install nativewind@2.0.11 tailwindcss@3.3.2
npx expo start -c
```

### Error: "Cannot find module 'babel-preset-expo'"
# aveces la herramienta de babel surge error por la dependencia 
```bash
npm install babel-preset-expo
npx expo start -c
```

### Error: "Use process(css).then(cb) to work with async plugins"

```bash
npm install --save-exact tailwindcss@3.3.2
npx expo start -c
```

### Error General / Cache Issues

```bash
# Limpiar todo y reinstalar
rm -rf node_modules package-lock.json
npm install
npm install --save-exact tailwindcss@3.3.2 nativewind@2.0.11
npx expo start -c
```

## ✏️ Personalización

### Cambiar Información Personal

Edita el archivo `App.tsx` y modifica:

```typescript
const personalInfo = {
  name: 'Tu Nombre',
  title: 'Tu Profesión',
  avatar: require('./assets/tu-imagen.jpg'), // Imagen local
  bio: 'Tu biografía...',
}
```

**Nota:** El avatar usa una imagen local desde la carpeta `assets/`. Para cambiarla:
1. Agrega tu imagen en la carpeta `assets/`
2. Actualiza la ruta en `avatar: require('./assets/tu-imagen.jpg')`
3. La imagen es **clickeable** y se abrirá en un modal con animación

### Cambiar Contacto

```typescript
const contacts: Contact[] = [
  { icon: '📧', label: 'Email', value: 'tu@email.com' },
  { icon: '📍', label: 'Ubicación', value: 'Tu Ciudad' },
  { icon: '🔗', label: 'GitHub', value: 'github.com/tu-usuario' },
]
```

### Agregar/Modificar Habilidades

```typescript
const skills: Skill[] = [
  { id: 1, emoji: '⚛️', name: 'React Native' },
  { id: 2, emoji: '💙', name: 'TypeScript' },
  // Agrega más...
]
```

### Agregar/Modificar Proyectos

```typescript
const projects: Project[] = [
  {
    id: 1,
    emoji: '🎯',
    title: 'Nombre del Proyecto',
    description: 'Descripción del proyecto...',
    tags: ['React Native', 'TypeScript'],
  },
  // Agrega más...
]
```

## 🎨 Funcionalidades Interactivas

### Avatar Clickeable
- **Toca el avatar** para abrir un modal con la imagen en tamaño completo
- Animación de **fade** al abrir/cerrar
- Fondo oscuro semitransparente
- Cierra tocando fuera de la imagen o el botón "Cerrar"

## 📸 Capturas de Pantalla

```
┌────────────────────────────┐
│  ╔═══════════════════╗    │ ← Header con gradiente
│  ║  MI APP PERSONAL  ║    │
│  ╚═══════════════════╝    │
│      ╭────────╮           │ ← Avatar circular (CLICKEABLE)
│      │  Foto  │  👆       │
│      ╰────────╯           │
│   Miguel Ángel Rubiano    │
│  Desarrollador Full Stack │
│  ┌──────────────────────┐ │
│  │ 📧 Email             │ │
│  │ 📍 Ubicación         │ │
│  │ 🔗 GitHub            │ │
│  └──────────────────────┘ │
│  💪 Mis Habilidades       │
│  [⚛️  React Native]       │
│  [💙 TypeScript]          │
│  🚀 Mis Proyectos         │
│  ┌──────────────────────┐ │
│  │ 🎯 Proyecto 1        │ │
│  │ Descripción...       │ │
│  └──────────────────────┘ │
└────────────────────────────┘

     ↓ Al tocar el avatar ↓

┌────────────────────────────┐
│                            │
│  ┌──────────────────────┐ │ ← Modal con fondo oscuro
│  │                      │ │
│  │   [Imagen grande]    │ │   Imagen centrada
│  │                      │ │   en tamaño completo
│  └──────────────────────┘ │
│        ( Cerrar )          │ ← Botón para cerrar
│                            │
└────────────────────────────┘
```

## 🧪 Scripts Disponibles

```bash
npm start          # Iniciar Expo
npm run android    # Ejecutar en Android
npm run ios        # Ejecutar en iOS
npm run web        # Ejecutar en navegador
```

## 📝 Notas Importantes

- **NativeWind 2.0.11** es compatible con TailwindCSS 3.3.2 (NO usar v3.4+)
- Siempre usa `npx expo start -c` si cambias configuración de Babel o Tailwind
- El avatar usa una **imagen local** desde `assets/icon-Miguel-Rubiano.jpg`
- Los estilos usan `className` gracias a NativeWind
- **Avatar interactivo**: Toca la foto de perfil para verla en grande con animación
- El modal usa componentes nativos: `Modal`, `TouchableOpacity` y `Pressable`

## 📄 Licencia

Este proyecto es de uso personal y educativo.

## 👨‍💻 Autor

**Miguel Angel Rubiano Vargas**
- GitHub: (https://github.com/Miguelrubiano1211)
- Email: miguela_rubianov@soy.sena.edu.co

---