"use client";

import { useState, useCallback } from "react";

const ITEMS = [
  { id: 1, name: "Paper Towels", price: 12.99 },
  { id: 2, name: "Organic Eggs", price: 6.49 },
  { id: 3, name: "Laundry Detergent", price: 18.5 },
  { id: 4, name: "Sparkling Water", price: 7.99 },
  { id: 5, name: "Avocados", price: 4.5 },
];

const RECEIPT_TOTAL = ITEMS.reduce((sum, i) => sum + i.price, 0);

export default function InteractiveDemo() {
  const [claimedIds, setClaimedIds] = useState(new Set());
  const [popping, setPopping] = useState(false);

  const userTotal = ITEMS.filter((i) => claimedIds.has(i.id)).reduce(
    (sum, i) => sum + i.price,
    0
  );

  const toggle = useCallback((id) => {
    setClaimedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
    setPopping(true);
    setTimeout(() => setPopping(false), 200);
  }, []);

  return (
    <section id="demo" className="demo-section">
      <div className="container demo-layout">
        <div className="demo-info">
          <h2>Experience the magic.</h2>
          <p>
            This is exactly how it feels. Tap the items on the receipt to claim them as yours and watch the math happen instantly.
          </p>
          <div className="demo-stat">
            <div className="demo-stat-label">Your Total</div>
            <div className={`demo-stat-value ${popping ? "pop" : ""}`}>
              ${userTotal.toFixed(2)}
            </div>
          </div>
        </div>

        <div className="receipt">
          <div className="receipt-header">
            <div className="receipt-store">Target Run</div>
          </div>
          <div className="receipt-items">
            {ITEMS.map((item) => {
              const claimed = claimedIds.has(item.id);
              return (
                <div
                  key={item.id}
                  className={`receipt-item ${claimed ? "claimed" : ""}`}
                  onClick={() => toggle(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle(item.id);
                    }
                  }}
                >
                  <div className="receipt-item-left">
                    <span className="receipt-item-name">{item.name}</span>
                    <span className="receipt-item-price">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <span className="receipt-item-action">
                    {claimed ? "Claimed!" : "Claim"}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="receipt-footer">
            <span className="receipt-total-label">Total</span>
            <span className="receipt-total-value">
              ${RECEIPT_TOTAL.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
