import PageHeader from "@/components/PageHeader";
import { roadmap } from "@/lib/content";

export const metadata = { title: "Study Plan | dMAT Prep Hub" };

export default function PlanPage() {
  return (
    <>
      <PageHeader
        eyebrow="6-week roadmap"
        title="A simple, no-notes dMAT study plan."
        description="Use this roadmap as your first curriculum. It moves from orientation to Core Module mastery, subject review, mixed practice, and mock testing."
      />
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="roadmap">
          {roadmap.map((item) => (
            <article className="card roadmap-item" key={item.week}>
              <div className="week-badge">{item.week}</div>
              <div>
                <h3>{item.title}</h3>
                <p className="muted">{item.focus}</p>
                <ul className="check-list">
                  {item.tasks.map((task) => <li key={task}>{task}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
