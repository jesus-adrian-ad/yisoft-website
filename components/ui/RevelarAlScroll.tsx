import type { CSSProperties, ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

export function RevelarGrupo({ children, className }: Props) {
  return <div data-entrada="grupo" className={className}>{children}</div>;
}

export function RevelarAlScroll({
  children, className, variante = "suave", delay = 0,
}: Props & { variante?: "principal" | "suave"; delay?: number }) {
  return (
    <div data-pieza={variante} className={className}
      style={{ "--retardo": `${Math.min(delay, 0.14)}s` } as CSSProperties}>
      {children}
    </div>
  );
}
