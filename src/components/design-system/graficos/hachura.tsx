export function Hachura({ id, cor }: { id: string; cor: string }) {
  return (
    <defs>
      <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill={cor} fillOpacity={0.35} />
        <rect width="3" height="6" fill={cor} />
      </pattern>
    </defs>
  )
}
