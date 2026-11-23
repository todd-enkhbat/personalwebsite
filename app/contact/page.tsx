import { LetterShell } from "../components/LetterShell";
import { ContactConnections } from "../components/ContactConnections";
import { ContactEmblem } from "../components/ContactEmblem";
import { ContactStarfield } from "../components/ContactStarfield";
import { contactMap } from "../data/content";
import { ContactChannel } from "../components/ContactChannel";
import "./contact.css";

export default function ContactPage() {
  return (
    <div className="contact-page">
      <ContactStarfield />
      <LetterShell>
      <div className="contact-map" aria-label="Contact channels">
        <ContactEmblem />

        <ContactConnections />

        <div className="contact-map__col contact-map__col--left">
          {contactMap.left.map((item) => (
            <ContactChannel key={item.label} item={item} />
          ))}
        </div>

        <div className="contact-map__col contact-map__col--right">
          {contactMap.right.map((item) => (
            <ContactChannel key={item.label} item={item} right />
          ))}
        </div>
      </div>
      </LetterShell>
    </div>
  );
}
