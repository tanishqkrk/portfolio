import Image from "next/image";
import Link from "next/link";

export default function Avatar({ size = 64 }: { size?: number }) {
  return (
    <Link href="/" aria-label="Home" className="block w-fit">
      <Image
        src="/menew.webp"
        alt="Tanishq Kaushal"
        width={size * 2}
        height={size * 2}
        style={{ width: size, height: size }}
        className="rounded-full object-cover bg-subtle"
        priority
      />
    </Link>
  );
}
