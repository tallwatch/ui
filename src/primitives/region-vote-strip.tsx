import { cn } from "@tallwatch/ui/lib/cn";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@tallwatch/ui/primitives/popover";

export type RegionVote = "up" | "down" | "degraded" | "abstain" | "unknown";

const REGION_VOTE_LABEL: Record<RegionVote, string> = {
  up: "Up",
  down: "Down",
  degraded: "Degraded",
  abstain: "No vote",
  unknown: "Pending",
};

function voteOf(
  votes: Partial<Record<string, RegionVote>>,
  region: string,
): RegionVote {
  return votes[region] ?? "unknown";
}

function voteSummary(
  regions: readonly string[],
  votes: Partial<Record<string, RegionVote>>,
): string {
  const n = regions.length;
  if (n === 0) return "No regions configured";
  const noun = n === 1 ? "region" : "regions";
  const with_ = (vote: RegionVote) =>
    regions.filter((r) => voteOf(votes, r) === vote);
  const down = with_("down");
  if (down.length > 0) {
    return `${down.length} of ${n} ${noun} failing: ${down.join(", ")}`;
  }
  const degraded = with_("degraded");
  if (degraded.length > 0) {
    return `${degraded.length} of ${n} ${noun} degraded: ${degraded.join(", ")}`;
  }
  const up = with_("up").length;
  if (up === n) return n === 1 ? "1 region up" : `All ${n} regions up`;
  return `${up} of ${n} ${noun} up, ${n - up} not reporting`;
}

const MARK = "h-3.5 w-1.5 shrink-0 rounded-xs";
const VOTE_MARK: Record<RegionVote, string> = {
  down: "bg-status-down",
  degraded: "bg-status-degraded",
  up: "bg-status-up",
  unknown: "bg-status-unknown",
  abstain: "bg-input",
};

export function RegionVoteStrip({
  regions,
  votes,
  detail,
}: {
  regions: readonly string[];
  votes: Partial<Record<string, RegionVote>>;
  detail?: Partial<Record<string, string>>;
}) {

  return (
    <Popover>
      <PopoverTrigger
        openOnHover
        delay={200}
        aria-label={voteSummary(regions, votes)}
        render={
          <button
            type="button"
            className="inline-flex h-4 items-center gap-0.5 rounded-xs align-middle outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          />
        }
      >
        {regions.map((region) => (
          <span
            key={region}
            className={cn(MARK, VOTE_MARK[voteOf(votes, region)])}
          />
        ))}
      </PopoverTrigger>
      <PopoverContent align="start">
        <ul className="flex flex-col gap-1.5 text-sm">
          {regions.map((region) => {
            const vote = voteOf(votes, region);
            return (
              <li key={region} className="flex items-center gap-2">
                <span aria-hidden className="flex h-3.5 items-end">
                  <span className={cn(MARK, VOTE_MARK[vote])} />
                </span>
                <span className="w-10 shrink-0">{region}</span>
                <span className="w-16 shrink-0">{REGION_VOTE_LABEL[vote]}</span>
                <span className="truncate text-muted-foreground">
                  {detail?.[region]}
                </span>
              </li>
            );
          })}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
