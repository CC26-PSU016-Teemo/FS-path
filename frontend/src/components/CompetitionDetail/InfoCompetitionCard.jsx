import {
  Globe,
  Mail,
  Phone,
} from "lucide-react";

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" 
       stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <circle cx="17.5" cy="6.5" r="1.5"></circle>
  </svg>
);

export default function InfoCompetitionCard({
  organizerLogo,
  organizerName,
  organizerDescription,
  organizerWebsite,
  organizerInstagram,
  organizerEmail,
  organizerWhatsapp,
}) {

  return (

    <section
      className="
        bg-white rounded-3xl
        p-6 shadow-sm
      "
    >

      {/* Header */}
      <div className="text-center mb-6">

        <img
          src={organizerLogo}
          alt={organizerName}
          className="
            w-24 h-24
            rounded-3xl
            object-cover
            mx-auto mb-4
            border border-slate-200
          "
        />

        <h2
          className="
            text-2xl font-bold
            text-indigo-950
            mb-2
          "
        >
          {organizerName}
        </h2>

        <p
          className="
            text-sm text-slate-500
            leading-relaxed
          "
        >
          {organizerDescription}
        </p>

      </div>

      {/* Links */}
      <div className="space-y-3">

        <a
          href={organizerWebsite}
          target="_blank"
          className="
            flex items-center gap-3
            rounded-2xl
            border border-slate-100
            px-4 py-3
            hover:bg-slate-50
            transition
          "
        >

          <Globe
            className="text-indigo-500"
            size={18}
          />

          <span className="text-sm font-medium text-slate-700">
            Website
          </span>

        </a>

        <a
          href={`https://instagram.com/${organizerInstagram?.replace("@", "")}`}
          target="_blank"
          className="
            flex items-center gap-3
            rounded-2xl
            border border-slate-100
            px-4 py-3
            hover:bg-slate-50
            transition
          "
        >

          <InstagramIcon />

          <span className="text-sm font-medium text-slate-700">
            {organizerInstagram}
          </span>

        </a>

        <a
          href={`mailto:${organizerEmail}`}
          className="
            flex items-center gap-3
            rounded-2xl
            border border-slate-100
            px-4 py-3
            hover:bg-slate-50
            transition
          "
        >

          <Mail
            className="text-sky-500"
            size={18}
          />

          <span className="text-sm font-medium text-slate-700">
            {organizerEmail}
          </span>

        </a>

        <a
          href={`https://wa.me/${organizerWhatsapp}`}
          target="_blank"
          className="
            flex items-center gap-3
            rounded-2xl
            border border-slate-100
            px-4 py-3
            hover:bg-slate-50
            transition
          "
        >

          <Phone
            className="text-green-500"
            size={18}
          />

          <span className="text-sm font-medium text-slate-700">
            {organizerWhatsapp}
          </span>

        </a>

      </div>

    </section>
  );
}