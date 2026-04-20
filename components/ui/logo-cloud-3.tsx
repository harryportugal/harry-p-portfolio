import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { cn } from "@/lib/utils";
import Image from "next/image";

type Logo = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type LogoCloudProps = React.ComponentProps<"div"> & {
  logos: Logo[];
};

export function LogoCloud({ className, logos, ...props }: LogoCloudProps) {
  return (
    <div
      {...props}
      className={cn(
        "overflow-hidden py-8 [mask-image:linear-gradient(to_right,transparent,black,transparent)]",
        className
      )}
    >
      <InfiniteSlider gap={80} reverse duration={80} durationOnHover={25}>
        {logos.map((logo) => (
          <div key={`logo-${logo.alt}`} className="relative h-8 md:h-12 lg:h-14 w-auto flex items-center justify-center">
            <Image
              alt={logo.alt}
              className="pointer-events-none select-none dark:brightness-0 dark:invert opacity-70 hover:opacity-100 transition-opacity duration-300 object-contain"
              src={logo.src}
              width={logo.width || 120}
              height={logo.height || 48}
              unoptimized
            />
          </div>
        ))}
      </InfiniteSlider>
    </div>
  );
}
