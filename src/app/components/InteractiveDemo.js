"use client";

import { useState, useCallback } from "react";

const ITEMS = [
  { id: 1, name: "Paper Towels", price: 12.99 },
  { id: 2, name: "Organic Eggs", price: 6.49 },
  { id: 3, name: "Laundry Detergent", price: 18.5 },
  { id: 4, name: "Sparkling Water (12pk)", price: 7.99 },
  { id: 5, name: "Avocados", price: 4.5 },
  { id: 6, name: "Dish Soap", price: 3.29 },
];

const RECEIPT_TOTAL = ITEMS.reduce((sum, item) => sum + item.price, 0);

export default function InteractiveDemo() {
  const [claimedIds, setClaimedIds] = useState(new Set());
  const [popping, setPopping] = useState(false);

  const userTotal = ITEMS.filter((item) => claimedIds.has(item.id)).reduce(
    (sum, item) => sum + item.price,
    0
  );

  const toggleClaim = useCallback((id) => {
    setClaimedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });

    setPopping(true);
    setTimeout(() => setPopping(false), 200);
  }, []);

  return (
    <section id="demo" className="demo-section">
      <div className="container">
        <div className="section-label">Try It</div>
        <div className="demo-layout">
          <div className="demo-info">
            <h2 className="demo-title">Experience the claims system</h2>
            <p className="demo-desc">
              Click on items below to claim them as yours. Watch your total
              update in real time — this is how Sero distributes the
              responsibility of splitting.
            </p>
            <div className="demo-stat">
              <span className="demo-stat-label">Your Total</span>
              <span
                className={`demo-stat-value ${popping ? "pop" : ""}`}
              >
                ${userTotal.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="receipt">
            <div className="receipt-header">
              <span className="receipt-store">Target</span>
              <span className="receipt-date">Apr 22, 2026</span>
            </div>
            <div className="receipt-items">
              {ITEMS.map((item) => {
                const claimed = claimedIds.has(item.id);
                return (
                  <div
                    key={item.id}
                    className={`receipt-item ${claimed ? "claimed" : ""}`}
                    onClick={() => toggleClaim(item.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleClaim(item.id);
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
                      {claimed ? "Claimed" : "Claim"}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="receipt-footer">
              <span className="receipt-total-label">Receipt Total</span>
              <span className="receipt-total-value">
                ${RECEIPT_TOTAL.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
