/**
 * Texto que "rueda" al pasar el mouse o enfocar el enlace/botón padre:
 * la copia sube y entra un duplicado desde abajo. El duplicado es aria-hidden,
 * así el nombre accesible no se repite. El efecto vive en globals.css.
 */
export function RollingLabel({ children }: { children: string }) {
  return (
    <span className="roll-label">
      <span className="roll-a">{children}</span>
      <span className="roll-b" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}
