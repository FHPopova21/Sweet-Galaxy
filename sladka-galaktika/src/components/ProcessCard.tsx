import Image from "next/image";

export type ProcessCardProps = {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export default function ProcessCard({
  number,
  title,
  description,
  image,
  imageAlt,
}: ProcessCardProps) {
  return (
    <div className="process-card-reveal">
      <article className="process-card">
        <div className="process-card-frame">
          <div className="process-card-image">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 767px) 220px, 250px"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
        <div className="process-card-body">
          <h3 className="process-card-title">
            <span className="process-card-number">{number}</span>
            <span>{title}</span>
          </h3>
          <p className="process-card-description">{description}</p>
        </div>
      </article>
    </div>
  );
}
