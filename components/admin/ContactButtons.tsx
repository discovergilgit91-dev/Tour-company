import { PhoneIcon } from "@/components/ui/icons";
import { internationalDigits } from "@/lib/admin/format";

const CLASS =
  "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors sm:flex-none";

export default function ContactButtons({ phone, name }: { phone: string | null; name: string | null }) {
  const digits = phone ? internationalDigits(phone) : "";
  if (!digits) return null;

  return (
    <div className="flex gap-2.5">
      <a href={`tel:+${digits}`} aria-label={`Call ${name ?? phone}`} className={`${CLASS} border border-forest/20 bg-white text-forest hover:border-forest/50`}>
        <PhoneIcon size={16} />
        Call
      </a>
      <a
        href={`https://wa.me/${digits}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp ${name ?? phone}`}
        className={`${CLASS} bg-green text-white hover:bg-green-dark`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3.5a8.4 8.4 0 0 0-7.2 12.7L3.8 20.5l4.4-1.2A8.4 8.4 0 1 0 12 3.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
        WhatsApp
      </a>
    </div>
  );
}
