
import certificateIcon from "../assests/icons/certificate.svg";

const certificates = [
  {
    id: 1,
    description: (
      <>
        ISO 37301 
        Compliance<br /> Management System<br/> certification
      </>
    ),
  },
  {
    id: 2,
    description: (
      <>
        ISO/IEC 27001:2022 <br />
        Information Security <br/>
        certification
      </>
    ),
  },
  {
    id: 3,
    description: (
      <>
       PCI DSS v4.0 <br/>
       certification for payment <br/>card data security
      </>
    ),
  },
];

export default function Certificates() {
  return (
    <section className="certificates">
      <h2 className="certificates__title">
       Certifications and Standards
      </h2>

      <div className="certificates__cards">
        {certificates.map((certificate) => (
          <article
            className="certificates__card"
            key={certificate.id}
          >
            <img
              src={certificateIcon}
              alt=""
              className="certificates__icon"
            />

            <p className="certificates__text">
              {certificate.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
