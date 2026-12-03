import { Mail, MessageCircle, Phone } from "lucide-react";
import SectionTitle from "../components/SectionTitle.jsx";

function SimplePage() {
  return (
    <div className="page-fade min-h-[calc(100vh-6rem)] pt-24">
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="mx-auto max-w-3xl">
          <SectionTitle
            as="h1"
            title="Contact"
            description="For portfolio review, collaboration, or design discussion, please contact ZHI HUI."
          />
          <div className="w-full max-w-xl border-y border-line/80">
            <a data-contact-email className="group flex items-center justify-between gap-6 py-5 text-primary transition duration-300 hover:text-clay sm:px-1" href="mailto:2806203632@qq.com">
              <span><span className="block text-xs uppercase tracking-[0.18em] text-ink/45">Send an Email</span><span className="mt-2 block break-all font-sans text-2xl text-ink sm:text-3xl">2806203632@qq.com</span></span>
              <Mail className="shrink-0" size={22} />
            </a>
            <div className="flex items-center justify-between gap-6 border-t border-line/70 py-5 sm:px-1">
              <span><span className="block text-xs uppercase tracking-[0.18em] text-ink/45">Phone</span><span className="mt-2 block font-sans text-2xl text-ink sm:text-3xl">17367746957</span></span>
              <Phone className="shrink-0 text-primary" size={22} />
            </div>
            <div className="flex items-center justify-between gap-6 border-t border-line/70 py-5 sm:px-1">
              <span><span className="block text-xs uppercase tracking-[0.18em] text-ink/45">WeChat</span><span className="mt-2 block font-sans text-2xl text-ink sm:text-3xl">flipped-zzhh</span></span>
              <MessageCircle className="shrink-0 text-primary" size={22} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SimplePage;
