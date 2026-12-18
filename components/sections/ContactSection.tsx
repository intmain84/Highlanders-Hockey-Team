import ContainerLarge from "@/components/common/ContainerLarge";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import ContactForm from "@/components/ContactForm";
import SpacerLarge from "../common/SpacerLarge";

const CONTACTS = [
  {
    label: "Email",
    value: "hello@adhighlanders.ae",
    href: "mailto:hello@adhighlanders.ae",
  },
  { label: "Phone", value: "+999 999 99 99" },
  { label: "Social", value: "Instagram", href: "#" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="w-full">
      <SpacerLarge />
      <PaddingGlobal>
        <ContainerLarge>
          <div className="flex flex-col lg:flex-row lg:justify-between lg:gap-8">
            <div className="flex flex-col lg:w-full lg:max-w-[28.875rem] lg:justify-between lg:pb-[1.1875rem]">
              <div className="flex flex-col gap-4">
                <h2 className="text-[3.375rem] font-bold leading-[3.75rem] text-accent lg:whitespace-nowrap lg:text-[4.5rem] lg:leading-[4.41rem] lg:tracking-[-0.18rem]">
                  Get in touch
                </h2>
                <p className="text-sm leading-5 text-foreground-muted lg:text-base lg:font-medium lg:leading-6">
                  Tryouts are open to registered players. For sponsorship,
                  partnership or media enquiries, contact us through the same
                  inbox and let us know the nature of your enquiry.
                </p>
              </div>

              <dl className="mt-6 flex flex-col gap-4 lg:mt-0">
                {CONTACTS.map((contact) => (
                  <div
                    key={contact.label}
                    className="flex items-start justify-between gap-4"
                  >
                    <dt className="text-[0.625rem] font-medium uppercase leading-normal tracking-[0.125rem] text-foreground-muted">
                      {contact.label}
                    </dt>
                    <dd className="text-sm text-foreground">
                      {contact.href ? (
                        <a
                          href={contact.href}
                          className="inline-block cursor-pointer border-b border-foreground-muted leading-[1.0625rem] transition-opacity duration-300 hover:opacity-70"
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <span className="leading-5">{contact.value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <ContactForm className="-mx-2 mt-[1.8125rem] lg:mx-0 lg:mt-0 lg:w-full lg:max-w-[28.875rem]" />
          </div>
        </ContainerLarge>
      </PaddingGlobal>
    </section>
  );
}
