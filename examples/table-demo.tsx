import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const board = [
  { rank: 1, name: "NightRider", cash: 4_820_300, jobs: 212 },
  { rank: 2, name: "You", cash: 1_204_880, jobs: 146 },
  { rank: 3, name: "Pelican", cash: 998_120, jobs: 131 },
  { rank: 4, name: "Lowtide", cash: 640_500, jobs: 98 },
]

export default function TableDemo() {
  return (
    <Table>
      <TableCaption>Weekly leaderboard · resets Monday</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">Rank</TableHead>
          <TableHead>Player</TableHead>
          <TableHead className="text-right">Earnings</TableHead>
          <TableHead className="text-right">Jobs</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {board.map((r) => (
          <TableRow key={r.rank} data-state={r.name === "You" ? "selected" : undefined}>
            <TableCell className={r.rank === 1 ? "font-display text-xl text-accent" : "font-display text-xl text-muted-foreground"}>
              {r.rank}
            </TableCell>
            <TableCell className="font-semibold">{r.name}</TableCell>
            <TableCell className="text-right font-mono font-bold tabular-nums">${r.cash.toLocaleString("en-US")}</TableCell>
            <TableCell className="text-right font-mono tabular-nums">{r.jobs}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
