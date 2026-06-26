import Layout from "@/components/Layout";
import Seo from "@/components/Seo";

const press = [
  {
    date: "Oct 2025",
    title: "Speaking at Oracle International Conference 2025",
    body: "Sagar Gupta has been selected to speak at the Oracle International Conference 2025 in Las Vegas, sharing insights on ERP implementation and NetSuite best practices.",
  },
  {
    date: "Oct 2025",
    title: "Expert Judge at Code Olympics, London",
    body: "Selected as an Expert Judge for the Code Olympics competition held in London, evaluating innovative solutions from developers worldwide.",
  },
];

const PressPage = () => (
  <Layout>
    <Seo
      title="Press & recognition — suitepedia.com"
      description="Press, speaking engagements, and recognition for Sagar Gupta, including Oracle International Conference 2025 and Code Olympics London."
      path="/press"
    />
    <div className="container-blog py-12 max-w-3xl">
      <p className="mono-label">// press</p>
      <h1 className="mt-2 font-heading text-3xl md:text-4xl font-bold tracking-tight text-foreground">
        Press &amp; recognition
      </h1>
      <div className="mt-8 space-y-4">
        {press.map((p) => (
          <article key={p.title} className="rounded-md border border-border bg-card p-5">
            <p className="mono-label">{p.date}</p>
            <h3 className="mt-2 font-heading text-lg font-bold text-foreground">{p.title}</h3>
            <p className="mt-2 text-[15px] text-muted-foreground leading-relaxed">{p.body}</p>
          </article>
        ))}
      </div>
    </div>
  </Layout>
);

export default PressPage;
