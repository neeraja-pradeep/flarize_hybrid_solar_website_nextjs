import { FitQuestions } from './fit-questions';
import { RecommendationPanel } from './recommendation-panel';

interface SuitabilityCheckProps {
  onGridUrl: string;
  comparisonUrl: string;
}

/** Questions on the left, live recommendation on the right. */
export function SuitabilityCheck({ onGridUrl, comparisonUrl }: SuitabilityCheckProps) {
  return (
    <div className="mt-6 grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-6 max-lg:grid-cols-1">
      <FitQuestions />
      <RecommendationPanel onGridUrl={onGridUrl} comparisonUrl={comparisonUrl} />
    </div>
  );
}
