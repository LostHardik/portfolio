export const UNITS: Array<[string, string, number, number]> = [
  ['Maple', '101', 14000, 14000],
  ['Maple', '102', 12500, 8000],
  ['Maple', '103', 15000, 15000],
  ['Cedar', '201', 16000, 0],
  ['Cedar', '202', 15000, 15000],
  ['Cedar', '203', 17000, 12000],
];

export const REPORTS = [
  {
    place: 'North beach',
    type: 'High waves',
    note: 'Waves reached the steps by the beach entrance.',
    x: 41,
    y: 15,
  },
  {
    place: 'Westport',
    type: 'Street flooding',
    note: 'Water covers the road beside the market.',
    x: 21,
    y: 51,
  },
  {
    place: 'East pier',
    type: 'Pier damage',
    note: 'A section of railing is missing beside the jetty.',
    x: 58,
    y: 44,
  },
  {
    place: 'Harbour road',
    type: 'Waterlogging',
    note: 'Standing water is blocking the lower lane.',
    x: 65,
    y: 74,
  },
  {
    place: 'South cove',
    type: 'Erosion',
    note: 'A stretch of the beach path has washed away.',
    x: 82,
    y: 89,
  },
];

export const TAKEN_SEATS = new Set(['A2', 'A3', 'B5', 'C1']);
export const money = (x: number) => `₹${x.toLocaleString('en-IN')}`;

