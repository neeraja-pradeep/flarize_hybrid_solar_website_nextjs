'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { POWER_FLOW_STATES } from '../power-flow-states';
import { Battery, GridPylon, House, HybridInverter, SolarPanel } from './device-illustrations';
import { FlowLine } from './flow-line';
import { FlowNode } from './flow-node';

const PANEL_ID = 'dg-panel';
const tabId = (id: string) => `tab-${id}`;

const LEGEND = [
  { label: 'Solar energy', swatch: 'bg-yellow' },
  { label: 'Stored energy', swatch: 'bg-orange' },
  { label: 'Grid energy', swatch: 'bg-teal' },
];

/** Tabbed explainer of how energy moves at daytime, nighttime and in a power cut. */
export function PowerFlowDiagram() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const state = POWER_FLOW_STATES[activeIndex] ?? POWER_FLOW_STATES[0]!;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = POWER_FLOW_STATES.length - 1;
    const keyTargets: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: last,
    };
    const target = keyTargets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    const next = (target + POWER_FLOW_STATES.length) % POWER_FLOW_STATES.length;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label="Time of day"
        className="mx-auto flex w-max max-w-full gap-1 rounded-full bg-n100 p-[5px] max-md:w-full"
      >
        {POWER_FLOW_STATES.map((s, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={tabId(s.id)}
              aria-selected={isSelected}
              aria-controls={PANEL_ID}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className="h-11 rounded-full border-0 bg-transparent px-7 text-base/6 font-semibold whitespace-nowrap text-ink hover:bg-teal/6 aria-selected:bg-teal aria-selected:text-white max-md:flex-auto max-md:px-3 max-md:text-[14px] max-xs:px-2 max-xs:text-[13px]"
            >
              {s.tab}
            </button>
          );
        })}
      </div>
      <div
        id={PANEL_ID}
        role="tabpanel"
        aria-labelledby={tabId(state.id)}
        tabIndex={0}
        className="mx-auto mt-10 max-w-[820px] rounded-2xl bg-n100 px-[clamp(16px,4vw,40px)] pt-10 pb-7 focus-visible:outline-offset-4 max-md:mt-6 max-md:px-3 max-md:pt-7 max-md:pb-5"
      >
        <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(20px,1fr)_minmax(0,1.2fr)_minmax(20px,1fr)_minmax(0,1.2fr)] grid-rows-[auto_64px_auto_64px_auto] place-items-center max-sm:grid-cols-[minmax(0,1.5fr)_minmax(12px,.6fr)_minmax(0,1.5fr)_minmax(12px,.6fr)_minmax(0,1.5fr)] max-sm:grid-rows-[auto_48px_auto_48px_auto]">
          <FlowNode className="col-start-3 row-start-1" illustration={<GridPylon />} label="Grid" status={state.grid.status} />
          <FlowLine className="col-start-3 row-start-2" orientation="vertical" line={state.grid.line} note={state.grid.note} />
          <FlowNode className="col-start-1 row-start-3" illustration={<SolarPanel />} label="Solar panels" status={state.solar.status} />
          <FlowLine className="col-start-2 row-start-3 w-full" orientation="horizontal" line={state.solar.line} />
          <FlowNode
            className="col-start-3 row-start-3"
            illustration={<HybridInverter led={state.inverter.led} />}
            label="Hybrid inverter"
            status={state.inverter.status}
          />
          <FlowLine className="col-start-4 row-start-3 w-full" orientation="horizontal" line={state.home.line} />
          <FlowNode
            className="col-start-5 row-start-3"
            illustration={<House windows={state.home.windows} />}
            label="Home"
            status={state.home.status}
          />
          <FlowLine className="col-start-3 row-start-4" orientation="vertical" line={state.battery.line} note={state.battery.note} />
          <FlowNode
            className="col-start-3 row-start-5"
            illustration={<Battery charge={state.battery.charge} />}
            label="Battery"
            status={state.battery.status}
          />
        </div>
        <p aria-hidden="true" className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-n600">
          {LEGEND.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-2">
              <i className={`h-[5px] w-4 rounded-[3px] ${item.swatch}`} />
              {item.label}
            </span>
          ))}
        </p>
        <p className="mt-3 text-center text-sm text-n600">
          Behaviour depends on system configuration and applicable KSEB connection rules.
        </p>
      </div>
      <p
        aria-live="polite"
        className="mx-auto mt-7 max-w-[620px] text-center text-xl leading-7 font-semibold text-balance text-ink max-md:text-base max-md:leading-6"
      >
        {state.caption}
      </p>
    </>
  );
}
