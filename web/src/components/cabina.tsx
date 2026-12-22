type Ojos = "normal" | "piensa" | "listo" | "guino";

const arco = (x: number) => `M${x} 168C${x + 4} 138 ${x + 34} 138 ${x + 38} 168`;

/** El personaje de ManiBot. `Dibujo` va dentro de otro SVG; `Cabina` es la imagen suelta. */
export function Dibujo({ ojos = "normal", cuerpo = "#2b3ff2", visor = "#fff", trazo = "#11143d" }: {
  ojos?: Ojos; cuerpo?: string; visor?: string; trazo?: string;
}) {
  const pildora = (x: number, y = 132, h = 48) => <rect x={x} y={y} width="26" height={h} rx="13" fill={trazo} />;
  const feliz = (x: number) => <path d={arco(x)} fill="none" stroke={trazo} strokeWidth="17" strokeLinecap="round" />;
  return (
    <>
      <path d="M118 92L150 44L182 92" fill="none" stroke={cuerpo} strokeWidth="15" strokeLinejoin="round" />
      <path d="M94 82H206A54 54 0 0 1 260 136V180A54 54 0 0 1 206 234H124C80 234 60 266 20 266C42 246 40 222 40 180V136A54 54 0 0 1 94 82Z" fill={cuerpo} />
      <rect x="64" y="108" width="172" height="96" rx="40" fill={visor} />
      {ojos === "normal" && <>{pildora(101)}{pildora(173)}</>}
      {ojos === "piensa" && <>{pildora(115, 120, 40)}{pildora(187, 120, 40)}</>}
      {ojos === "listo" && <>{feliz(96)}{feliz(166)}</>}
      {ojos === "guino" && <>{pildora(101)}{feliz(166)}</>}
      <rect x="127" y="28" width="46" height="24" rx="12" fill={cuerpo} />
    </>
  );
}

export function Cabina({ className, ...dibujo }: { className?: string } & Parameters<typeof Dibujo>[0]) {
  return (
    <svg viewBox="8 26 268 244" className={className} aria-hidden="true">
      <Dibujo {...dibujo} />
    </svg>
  );
}
