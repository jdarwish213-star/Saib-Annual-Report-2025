

import First from "../assests/images/financial-first.png";
import Second from "../assests/images/financial-second.png";
import Third from "../assests/images/financial-third.png";
import Forth from "../assests/images/financial-fourth.png";
import Fifth from "../assests/images/financial-fifth.png";
import Sixth from "../assests/images/financial-sixth.png";

const financialData = [
  {
    id: 1,
    title: "Total assets",
    value: (
  <>
    (2024: <span className="icon-saudi_riyal_new" role="img" aria-label="Saudi riyal"></span>41 BN)
  </>
),
    icon: First,
  },
  {
  id: 2,
  title: "Total equity",
  value: (
    <>
      (2024: <span className="icon-saudi_riyal_new" role="img" aria-label="Saudi riyal"></span>21.13 BN)
    </>
  ),
  icon: Second,
},
{
  id: 3,
  title: "Total investment portfolio",
  value: (
    <>
      (2024: <span className="icon-saudi_riyal_new" role="img" aria-label="Saudi riyal"></span>41 BN)
    </>
  ),
  icon: Third,
},
{
  id: 4,
  title: "Net income",
  value: (
    <>
      (2024: <span className="icon-saudi_riyal_new" role="img" aria-label="Saudi riyal"></span>1,957 MN)
    </>
  ),
  icon: Forth,
},
  {
    id: 5,
    title: "Total income",
    value: "(2024: %4,178 MN)",
    icon: Fifth,
  },
  {
    id: 6,
    title: "Return on Equity (ROE)",
    value: "(2024: 12.75%)",
    icon: Sixth,
  },
];


export default function FinancialHighlights() {
  return (
    <section className="financial-highlights">
      <h2 className="financial-highlights__title">
        Financial Highlights
      </h2>

      <div className="financial-highlights__list">
        {financialData.map((item) => (
          <article
            key={item.id}
            className="financial-highlights__card"
          >
           

            <h3 className="financial-highlights__name">
              {item.title}
            </h3>

            <img
              src={item.icon}
              alt=""
               className={`financial-highlights__icon ${
    item.id === 6 ? "financial-highlights__icon--last" : ""
  }`}
            />

            <span className="financial-highlights__value">
              {item.value}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
