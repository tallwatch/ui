"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@tallwatch/ui/primitives/table";
import { InlineMeter } from "@tallwatch/ui/primitives/usage-meter";

const SERVERS = [
  { name: "shop-web", memory: 58, memoryOf: "9.3 GB of 16.0 GB", disk: 46 },
  { name: "shop-db", memory: 84, memoryOf: "26.9 GB of 32.0 GB", disk: 93 },
  { name: "shop-queue", memory: 31, memoryOf: "2.5 GB of 8.0 GB", disk: 100 },
  { name: "shop-images", memory: null, memoryOf: undefined, disk: null },
];

export default function Servers() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Server</TableHead>
          <TableHead align="end">Memory</TableHead>
          <TableHead align="end">Disk</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {SERVERS.map(({ name, memory, memoryOf, disk }) => (
          <TableRow key={name}>
            <TableCell>{name}</TableCell>
            <TableCell align="end">
              <InlineMeter
                label={`${name} memory`}
                value={memory}
                detail={memoryOf}
              />
            </TableCell>
            <TableCell align="end">
              <InlineMeter label={`${name} disk`} value={disk} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
