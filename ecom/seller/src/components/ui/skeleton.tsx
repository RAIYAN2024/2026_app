// import { cn } from "@/lib/utils"

// function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
//   return (
//     <div
//       data-slot="skeleton"
//       className={cn("bg-accent animate-pulse rounded-md", className)}
//       {...props}
//     />
//   )
// }

// export { Skeleton }
import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#F2F2F2] rounded-md",
        className
      )}
      {...props}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(100deg, transparent, rgba(255,255,255,0.5), transparent)",
          transform: "translateX(-100%)",
          animation: "shimmer 1.2s ease-in-out infinite",
        }}
      />
      <style>
        {`
          @keyframes shimmer {
            100% { transform: translateX(100%); }
          }
        `}
      </style>
    </div>
  );
}

export { Skeleton };
