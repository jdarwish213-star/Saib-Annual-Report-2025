import awardIcon from "../assests/icons/Award-icon.svg";

const awards = [
  {
    id: 1,
    description:
      "Product of the Year 2025 in Saudi Arabia for the Travel Card and Travel Account.",
  },
  {
    id: 2,
    description:
      "Most Innovative Retail Banking Product in Saudi Arabia, International Finance Awards 2025.",
  },
  {
    id: 3,
    description:
      "Best Mobile Banking App in Saudi Arabia for the new retail app, International Finance Awards 2025.",
  },
  {
    id: 4,
    description:
      "Ranked fourth among the top 10 most influential banking and finance brands in Saudi Arabia by IPSOS.",
  },
  {
    id: 5,
    description:
      "Straight Through Processing excellence award from Citi, achieving over 99% STP in commercial payments.",
  },
  {
    id: 6,
    description:
      "Named among the world’s greenest companies by Newsweek.",
  },
  {
    id: 7,
    description:
      "Recognized as one of the most innovative financial services companies in the Middle East by Fast Company.",
  },
];

export default function Awards() {
  return (
    <section className="awards">
        <h2 className="awards__title">
            Awards and recognition
        </h2>

        
      <div className="awards__viewport">
        <div className="awards__track">
          {[...awards, ...awards].map((award, index) => (
            <article
              key={`${award.id}-${index}`}
              className="awards__card"
            >
              <img
                src={awardIcon}
                alt=""
                className="awards__icon"
              />

              <div className="awards__info">
                <p>{award.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}