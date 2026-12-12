import Image from "next/image";

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span className={`monogram ${className}`} aria-hidden="true">
      <Image className="mark-light" src="/brand/monogram-obsidian.png" alt="" width={170} height={225} unoptimized />
      <Image className="mark-dark" src="/brand/monogram-ivory.png" alt="" width={170} height={225} unoptimized />
    </span>
  );
}

export function BrandLogo() {
  return <span className="brand-lockup"><Monogram /><span>FlegarDev</span></span>;
}
