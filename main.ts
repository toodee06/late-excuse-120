import { mkdirSync, writeFileSync } from 'node:fs';

const excuse =
  'Sorry I\'m late — my shower playlist reached the bridge, and leaving mid-bridge is legally a crime in this house.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', excuse);
