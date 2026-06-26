import { Linkedin, ExternalLink, Award, Mic, Terminal } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";

const AboutPage = () => {
  return (
    <Layout>
      <Seo
        title="About Sagar Gupta — suitepedia.com"
        description="Sagar Gupta — Computer Scientist and Technology Executive with 25+ years in Enterprise Systems, Cloud Computing, and AI-driven Digital Transformation. IEEE Senior Member and Forbes Technology Council Member."
        path="/about"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Sagar Gupta",
          url: "https://www.suitepedia.com/about",
          jobTitle: "Computer Scientist & Technology Executive",
          description:
            "Computer Scientist and Technology Executive with 25+ years of experience in Enterprise Systems, Cloud Computing and Digital Transformation using AI. IEEE Senior Member and Forbes Technology Council Member.",
          sameAs: [
            "https://www.linkedin.com/in/108sagargupta/",
            "https://erpwithsagar.com/",
          ],
        }}
      />
      <div className="container-blog py-14 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mono-label inline-flex items-center gap-1">
            <Terminal className="w-3 h-3 text-primary" /> /about
          </p>
          <h1 className="mt-3 font-heading text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Hi, I'm <span className="text-primary">Sagar Gupta</span>.
          </h1>
          <p className="mt-5 text-[17px] text-muted-foreground leading-relaxed">
            Computer Scientist and Technology Executive with{" "}
            <span className="text-foreground">25+ years of experience</span> in Enterprise
            Systems, Cloud Computing, and Digital Transformation using AI.
            <span className="text-foreground"> IEEE Senior Member</span> ·
            <span className="text-foreground"> Forbes Technology Council Member</span>.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { icon: Award, label: "Forbes Tech Council", desc: "Invitation-only, ~10% accept rate" },
            { icon: Award, label: "IEEE Senior Member", desc: "Top ~10% of IEEE members" },
            { icon: Mic, label: "SuiteWorld Speaker", desc: "NetSuite's flagship conference" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-md border border-border bg-card p-4 hover:border-primary/40 transition-colors"
            >
              <item.icon className="w-4 h-4 text-primary" />
              <h3 className="mt-2 font-heading font-bold text-sm text-foreground">
                {item.label}
              </h3>
              <p className="text-[12px] text-muted-foreground mt-0.5">{item.desc}</p>
            </div>
          ))}
        </div>

        <section className="mt-12">
          <p className="mono-label">// background</p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-foreground">
            Two and a half decades at the intersection of enterprise software and emerging tech.
          </h2>
          <p className="mt-3 text-[16px] text-muted-foreground leading-relaxed">
            As IT Solutions Manager at <span className="text-foreground">EST03 Inc.</span>, I lead
            the strategic direction and execution of critical technology initiatives across
            multiple business divisions — spanning ERP, CRM, cloud infrastructure, cybersecurity,
            artificial intelligence, software development, and business process automation.
          </p>
          <p className="mt-3 text-[16px] text-muted-foreground leading-relaxed">
            My career has been built around modernizing legacy systems, implementing advanced
            enterprise platforms, and adopting emerging technologies to drive measurable business
            performance. Along the way I've been a lead speaker at NetSuite's{" "}
            <span className="text-foreground">SuiteWorld</span>, a peer reviewer for scholarly
            journals and international conferences, and an invited member of executive technology
            forums.
          </p>
        </section>

        <section className="mt-12">
          <p className="mono-label">// mission</p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-foreground">
            Demystifying NetSuite, one post at a time.
          </h2>
          <p className="mt-3 text-[16px] text-muted-foreground leading-relaxed">
            <span className="text-foreground">suitepedia.com</span> was built to translate the
            world of Oracle NetSuite and ERP into clear, implementation-grade documentation. From
            pricing models and certifications to advanced configurations and integration patterns —
            every post is written from the field.
          </p>
        </section>


        <section className="mt-12">
          <p className="mono-label">// connect</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/in/108sagargupta/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground px-4 py-2 font-heading text-[13px] hover:opacity-90 transition-opacity"
            >
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
            <a
              href="https://erpwithsagar.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 font-heading text-[13px] text-foreground hover:border-primary hover:text-primary transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" /> erpwithsagar.com
            </a>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default AboutPage;
