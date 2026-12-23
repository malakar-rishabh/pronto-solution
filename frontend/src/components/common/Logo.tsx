import Image from "next/image";
import Link from "next/link";
import { getImagePath } from "@/utils/getImagePath";

export default function Logo() {
  return (
    <Link href="/" className="brand-logo">
      <Image
        src={getImagePath("/logos/pronto-logo.svg")}
        alt="Pronto Solutions"
        width={220}
        height={60}
        priority
      />
    </Link>
  );
}