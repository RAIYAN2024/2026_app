import { Card, CardContent } from "../ui/card";
import Image from "next/image";
export default function Loader() {
  return (
    <>
      <Image
        src="/loader-1.gif"
        alt="loader"
        width={120}
        height={120}
        quality={75}
        priority
        fetchPriority="high"
      />
    </>
  );
}
