import { siteConfig } from "@/lib/data";
import { getLineUrl } from "@/lib/site";
import Button from "./Button";
interface ContactButtonsProps {
  vehicleName?: string;
  className?: string;
}

export default function ContactButtons({
  vehicleName,
  className = "",
}: ContactButtonsProps) {
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      <Button href={getLineUrl()} variant="line" external>
        LINE
      </Button>
      <Button href={`tel:${siteConfig.phone}`} variant="outline" external>
        電話
      </Button>
      <Button
        href={`mailto:${siteConfig.email}${vehicleName ? `?subject=${encodeURIComponent(`【${vehicleName}】お問い合わせ`)}` : ""}`}
        variant="outline"
        external
      >
        メール
      </Button>
    </div>
  );
}
