import Layout from "@/components/Layout";
import Seo from "@/components/Seo";

const PrivacyPage = () => (
  <Layout>
    <Seo
      title="Privacy policy — suitepedia.com"
      description="How suitepedia.com collects, uses, and safeguards visitor data."
      path="/privacy"
    />
    <div className="container-blog py-12 max-w-3xl">
      <p className="mono-label">// legal</p>
      <h1 className="mt-2 font-heading text-3xl md:text-4xl font-bold tracking-tight text-foreground">
        Privacy policy
      </h1>
      <div className="mt-8 space-y-4 text-[16px] text-muted-foreground leading-relaxed">
        <p>
          Your privacy is important to us. suitepedia.com is committed to protecting your personal
          information. This policy outlines how we collect, use, and safeguard your data when you
          visit our website.
        </p>
        <p>
          We may collect non-personal information such as browser type, operating system, and pages
          visited to improve our content. We do not sell or share personal information with third
          parties.
        </p>
        <p>For questions regarding this privacy policy, please contact us via LinkedIn or website.</p>
      </div>
    </div>
  </Layout>
);

export default PrivacyPage;
