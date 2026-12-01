import { ICON_MAP } from '../assets/icons/catalog';

/**
 * Componente envoltorio para íconos custom del catálogo.
 * Uso: <CustomIcon name="pole-sport" size={32} className="opacity-80" />
 *
 * @param {string} name - Clave del ícono en el catálogo (kebab-case)
 * @param {number} [size=24] - Tamaño en px (ancho y alto)
 * @param {string} [className] - Clases adicionales de Tailwind/CSS
 * @param {string} [alt] - Texto alternativo para accesibilidad
 */
export default function CustomIcon({ name, size = 24, className = '', alt = '' }) {
  const src = ICON_MAP[name];

  if (!src) {
    console.warn(`[CustomIcon] Ícono "${name}" no encontrado en el catálogo.`);
    return null;
  }

  return (
    <img
      src={src}
      alt={alt || name}
      width={size}
      height={size}
      className={`inline-block ${className}`}
      loading="lazy"
    />
  );
}
