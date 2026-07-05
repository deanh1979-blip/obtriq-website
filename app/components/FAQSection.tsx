import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";
import Card from "./ui/Card";
import FadeIn from "./ui/FadeIn";

const faqs = [
  {
    question: "Is Obtriq a stock picking service?",
    answer:
      "No. Obtriq is being built as a market research platform. It helps users investigate filings, news, catalysts and historical outcomes rather than providing buy or sell signals.",
  },
  {
    question: "Who is Obtriq built for?",
    answer:
      "Retail traders, swing traders, catalyst researchers, paper traders and anyone who wants a structured way to study market-moving events.",
  },
  {
    question: "What makes it different from a news feed?",
    answer:
      "A news feed shows what just happened. Obtriq aims to capture the event, track what happened afterwards and make that history searchable.",
  },
  {
    question: "Will beginners be able to use it?",
    answer:
      "Yes. The platform is being designed to combine live discovery with plain-English research and educational content.",
  },
  {
    question: "Is the £10/month price final?",
    answer:
      "£10/month is the intended launch membership price. Future tiers may be added as the platform grows.",
  },
  {
    question: "Can users cancel anytime?",
    answer:
      "Yes. The intention is simple monthly access with no long-term contract.",
  },
];

export default function FAQSection() {
  return (
    <section className="bg-white">
      <Container className="py-28">
        <FadeIn>
          <SectionTitle
            badge="FAQ"
            title="Straight answers before early access."
            text="Obtriq is being built carefully. These are the main questions early users are likely to ask."
          />
        </FadeIn>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {faqs.map((faq) => (
            <FadeIn key={faq.question}>
              <Card className="h-full p-8">
                <h3 className="text-xl font-semibold text-[#071a3d]">
                  {faq.question}
                </h3>
                <p className="mt-4 leading-7 text-slate-600">{faq.answer}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}