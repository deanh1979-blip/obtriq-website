
import Link from "next/link";
import Image from "next/image";
export default function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Obtriq home">
      <Image
        className="brand-emblem"
        src="/product/obtriq-mark.png"
        alt=""
        width={36}
        height={36}
      />
      <span className="wordmark">
        OBTRI<span>Q</span>
      </span>
    </Link>
  );
}
