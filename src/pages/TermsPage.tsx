import Layout from "@/components/Layout";
import Seo from "@/components/Seo";

const TermsPage = () => (
  <Layout>
    <Seo
      title="Terms of service — suitepedia.com"
      description="Terms governing the use of suitepedia.com and its content."
      path="/terms"
    />
    <div className="container-blog py-12 max-w-3xl">
      <p className="mono-label">// legal</p>
      <h1 className="mt-2 font-heading text-3xl md:text-4xl font-bold tracking-tight text-foreground">
        Terms of service
      </h1>
      <div className="mt-8 space-y-4 text-[16px] text-muted-foreground leading-relaxed">
        <p>
          By accessing and using suitepedia.com, you agree to comply with these terms. All content
          published on this site is for informational purposes only and should not be considered
          professional advice.
        </p>
        <p>
          All articles, images, and content are the intellectual property of suitepedia.com and may
          not be reproduced without permission. Use of the site constitutes acceptance of these
          terms.
        </p>
      </div>
    </div>
  </Layout>
);

export default TermsPage;
