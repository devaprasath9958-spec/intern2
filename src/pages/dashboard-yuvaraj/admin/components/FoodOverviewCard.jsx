import React, { useState } from 'react';
import { Utensils } from 'lucide-react';
import SectionCard from '../../shared/SectionCard';

const MEAL_DATA_BY_PERIOD = {
  Today: {
    mealsServed: 320,
    menu: 'Rice, Sambar, Vegetable',
    status: 'On Track',
  },
  Yesterday: {
    mealsServed: 312,
    menu: 'Chapati, Dal Tadka, Paneer',
    status: 'Completed',
  },
  'This Week': {
    mealsServed: 2180,
    menu: 'Weekly Rotating Menu',
    status: 'On Track',
  },
};

export default function FoodOverviewCard() {
  const [period, setPeriod] = useState('Today');
  const current = MEAL_DATA_BY_PERIOD[period] || MEAL_DATA_BY_PERIOD.Today;

  return (
    <SectionCard
      title="Food Management Overview"
      icon={Utensils}
      headerRight={
        <select
          className="form-select form-select-sm"
          style={{ width: 'auto' }}
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          aria-label="Select food overview period"
        >
          <option value="Today">Today</option>
          <option value="Yesterday">Yesterday</option>
          <option value="This Week">This Week</option>
        </select>
      }
    >
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-1">
        <div>
          <div className="text-muted" style={{ fontSize: '0.78rem' }}>Meals Served</div>
          <div className="fs-4 fw-bold text-dark ta-tabular">{current.mealsServed}</div>
        </div>

        <div className="flex-grow-1" style={{ minWidth: '160px' }}>
          <div className="text-muted" style={{ fontSize: '0.78rem' }}>Menu Summary</div>
          <div className="small fw-semibold text-dark">{current.menu}</div>
        </div>

        <span className="ta-pill ta-pill-success">{current.status}</span>
      </div>
    </SectionCard>
  );
}
