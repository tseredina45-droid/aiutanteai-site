'use client';

import * as React from 'react';
import { isOfferActive } from '@/lib/offer';


export function Offer() {
  const [active, setActive] = React.useState(true);

  React.useEffect(() => {
    const check = () => setActive(isOfferActive());
    check();
    const timer = window.setInterval(check, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!active) {
    return (
      <div className="yd-offer">
        <p className="yd-now">20&nbsp;000&nbsp;₽</p>
      </div>
    );
  }

  return (
    <div className="yd-offer">
      <p className="yd-now">15&nbsp;000&nbsp;₽ <s><span className="yd-sr">вместо </span>20&nbsp;000&nbsp;₽</s></p>
      <p className="yd-cond">Скидка 5&nbsp;000&nbsp;₽ до&nbsp;10&nbsp;января включительно</p>
    </div>
  );
}
