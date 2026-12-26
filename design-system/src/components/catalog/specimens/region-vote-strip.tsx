"use client";

import { type RegionVote, RegionVoteStrip } from "@tallwatch/ui/primitives/region-vote-strip";
import { SpecimenSection } from "../specimen-layout";
import { keysOf, REGIONS } from "./fixtures";

const VOTES: Record<RegionVote, string> = {
  up: "Up",
  down: "Down",
  degraded: "Degraded",
  abstain: "No vote",
  unknown: "Pending",
};

const INCIDENT_CODE = `import { RegionVoteStrip } from "@tallwatch/ui/primitives/region-vote-strip";

<RegionVoteStrip
  regions={monitor.regions}
  votes={{ fra1: "down", iad1: "down", hil1: "down", sgp1: "down", syd1: "degraded", gru1: "up" }}
  detail={{ fra1: "Timed out after 15s, 12s ago", sgp1: "Timed out after 15s, 9s ago" }}
/>`;

const VOTES_CODE = `<RegionVoteStrip regions={["fra1"]} votes={{ fra1: "abstain" }} />`;

export default function RegionVoteStripSpecimen() {
  return (
    <>
      <SpecimenSection title="During an incident" note="4 of 6 regions agree, so an incident is open. Hover or focus the strip to see what each one got." code={INCIDENT_CODE}>
        <RegionVoteStrip
          regions={[...REGIONS]}
          votes={{ fra1: "down", iad1: "down", hil1: "down", sgp1: "down", syd1: "degraded", gru1: "up" }}
          detail={{
            fra1: "Timed out after 15s, 12s ago",
            iad1: "Timed out after 15s, 11s ago",
            hil1: "Timed out after 15s, 10s ago",
            sgp1: "Timed out after 15s, 9s ago",
            syd1: "HTTP 429 in 450ms, 8s ago",
            gru1: "HTTP 200 in 351ms, 8s ago",
          }}
        />
      </SpecimenSection>
      <SpecimenSection title="Every vote" note="No vote means the last result was too old or not clear. Pending means there is no result yet." code={VOTES_CODE}>
        <div className="flex flex-wrap justify-center gap-6">
          {keysOf(VOTES).map((vote) => (
            <div key={vote} className="flex flex-col items-center gap-2 text-xs text-muted-foreground">
              <RegionVoteStrip regions={["fra1"]} votes={{ fra1: vote }} />
              {VOTES[vote]}
            </div>
          ))}
        </div>
      </SpecimenSection>
    </>
  );
}
