'use client';

import * as React from 'react';

// Скидка действует по 10 января 2027 года включительно, по московскому времени.
// После этой даты страница сама показывает обычную цену.
const OFFER_ENDS = Date.parse('2027-01-11T00:00:00+03:00');

export function Offer() {
  const [active, setActive] = React.useState(true);

  React.useEffect(() => {
    const check = () => setActive(Date.now() < OFFER_ENDS);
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
