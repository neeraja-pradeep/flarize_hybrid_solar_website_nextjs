// What each part of the system does at three moments of the day (from the design).

export type FlowTone = 'solar' | 'stored' | 'grid' | 'idle' | 'down';

export interface FlowLine {
  tone: FlowTone;
  isReversed?: boolean;
  isIdle?: boolean;
}

export interface PowerFlowState {
  id: 'day' | 'night' | 'cut';
  tab: string;
  caption: string;
  grid: { status: string; note: string; line: FlowLine };
  solar: { status: string; line: FlowLine };
  inverter: { status: string; led: 'ok' | 'backup' };
  home: { status: string; line: FlowLine; windows: 'day' | 'night' };
  battery: { status: string; note: string; line: FlowLine; charge: number };
}

export const POWER_FLOW_STATES: readonly PowerFlowState[] = [
  {
    id: 'day',
    tab: 'Daytime',
    caption: 'Solar powers your home and charges the battery. Extra energy may go to the grid, where configured.',
    grid: { status: 'Connected', note: 'Surplus may go to the grid', line: { tone: 'solar', isReversed: true } },
    solar: { status: 'Generating', line: { tone: 'solar' } },
    inverter: { status: 'Charging battery', led: 'ok' },
    home: { status: 'Powered by solar', line: { tone: 'solar' }, windows: 'day' },
    battery: { status: 'Charging', note: 'Charging', line: { tone: 'solar' }, charge: 62 },
  },
  {
    id: 'night',
    tab: 'Nighttime',
    caption:
      'After sunset your home runs on the solar you stored during the day. The grid steps in only when the battery runs low.',
    grid: { status: 'Standby', note: 'Grid tops up if the battery runs low', line: { tone: 'grid', isIdle: true } },
    solar: { status: 'Idle after sunset', line: { tone: 'idle', isIdle: true } },
    inverter: { status: 'Running on battery', led: 'ok' },
    home: { status: 'Powered by stored solar', line: { tone: 'stored' }, windows: 'night' },
    battery: { status: 'Discharging', note: 'Supplying the home', line: { tone: 'stored', isReversed: true }, charge: 34 },
  },
  {
    id: 'cut',
    tab: 'Power cut',
    caption:
      'The grid fails, your essentials don’t. The inverter switches selected circuits to battery and solar automatically.',
    grid: { status: 'Grid down', note: 'Home isolated from the grid for safety', line: { tone: 'down', isIdle: true } },
    solar: { status: 'Still generating in daylight', line: { tone: 'solar' } },
    inverter: { status: 'Backup mode', led: 'backup' },
    home: { status: 'Essential circuits on', line: { tone: 'stored' }, windows: 'night' },
    battery: { status: 'Supplying backup', note: 'Backup power', line: { tone: 'stored', isReversed: true }, charge: 46 },
  },
];
