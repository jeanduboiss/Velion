import type { SiteCopy } from "@/lib/site/content"
import { BrandMark } from "./brand-mark"
import { cn } from "@/lib/utils"

/** One lion cut in four: each piece belongs to a person, and together they make the mark. */
export function TeamLion({ team, detail = false, className }: { team: SiteCopy["about"]["team"]; detail?: boolean; className?: string }) {
    return (
        <ul className={cn("team-lion", className)}>
            {team.map((person, i) => (
                <li key={person.name}>
                    <BrandMark className={`lion-piece lion-piece-${i}`} />
                    <div className={cn("absolute inset-x-0 p-4 sm:p-6", i < 2 ? "top-0" : "bottom-0")}>
                        <p className="font-title text-[clamp(1.05rem,1.9vw,1.6rem)] font-medium leading-tight tracking-[-0.03em]">{person.name}</p>
                        <p className="pt-1 text-sm font-bold sm:text-base">{person.role}</p>
                        {detail && <p className="hidden max-w-[28ch] pt-1 sm:block">{person.does}</p>}
                    </div>
                </li>
            ))}
        </ul>
    )
}
