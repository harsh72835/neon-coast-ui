import { Button } from "@/components/ui/button"
import {
  MissionCard,
  MissionCardFooter,
  MissionCardHeader,
  MissionCardMeta,
  MissionCardObjective,
  MissionCardObjectives,
  MissionCardStats,
  MissionCardTitle,
} from "@/components/ui/mission-card"

export default function MissionCardDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-5 md:grid-cols-2">
      <MissionCard status="active">
        <MissionCardHeader>
          <MissionCardTitle>Marina Lights</MissionCardTitle>
          <MissionCardMeta>From <strong>Rosa</strong> · Tidewater Beach</MissionCardMeta>
        </MissionCardHeader>
        <MissionCardStats reward="$12,500" difficulty={3} time="18:00" />
        <MissionCardObjectives>
          <MissionCardObjective done>Meet Rosa at the pier</MissionCardObjective>
          <MissionCardObjective>Photograph the yacht</MissionCardObjective>
          <MissionCardObjective optional>Don’t get spotted</MissionCardObjective>
        </MissionCardObjectives>
        <MissionCardFooter>
          <Button variant="sunset">Set waypoint</Button>
          <Button variant="ghost">Abandon</Button>
        </MissionCardFooter>
      </MissionCard>
      <MissionCard status="completed">
        <MissionCardHeader>
          <MissionCardTitle>Night Delivery</MissionCardTitle>
          <MissionCardMeta>From <strong>Dev</strong> · Port Saltmarsh</MissionCardMeta>
        </MissionCardHeader>
        <MissionCardStats reward="$4,200" difficulty={1} time="06:42" />
        <MissionCardObjectives>
          <MissionCardObjective done>Pick up the van</MissionCardObjective>
          <MissionCardObjective done>Deliver to the docks</MissionCardObjective>
        </MissionCardObjectives>
        <MissionCardFooter>
          <Button variant="outline">Replay</Button>
        </MissionCardFooter>
      </MissionCard>
    </div>
  )
}
