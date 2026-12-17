import Contact from '../components/Contact';
import { useStore } from '../context/StoreContext';

export default function ContactPage() {
  const { settings } = useStore();
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="kicker">Contact Surya Labs</span>
          <h1 className="display-heading">
            Connect with our <span className="serif">Bhopal</span> team.
          </h1>
          <p className="lead-copy">
            Visit our facility at {settings.address}, or send a direct business inquiry via Email
            or WhatsApp.
          </p>
        </div>
      </section>
      <Contact />
    </>
  );
}
