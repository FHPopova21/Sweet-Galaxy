import { businessContact } from "@/config/business";

export default function BusinessContactActions({
  className = "",
}: {
  className?: string;
}) {
  if (!businessContact.phoneE164 && !businessContact.viberChatUrl) return null;

  return (
    <div className={`business-contact-actions ${className}`.trim()}>
      {businessContact.phoneE164 && (
        <a className="pill" href={`tel:${businessContact.phoneE164}`}>
          Обади се
        </a>
      )}
      {businessContact.viberChatUrl && (
        <a
          className="pill viber-button"
          href={businessContact.viberChatUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Пиши във Viber
        </a>
      )}
    </div>
  );
}
