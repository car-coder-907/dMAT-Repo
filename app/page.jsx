import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import { courses, roadmap } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div>
          <span className="eyebrow">Independent dMAT prep platform</span>
          <h1>Course modules, videos, quizzes, login, and payment-ready access.</h1>
          <p>
            A Vercel-ready learning platform for dMAT preparation. Students can explore free preview lessons, sign in, track progress, and unlock paid modules after checkout.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/login">Create demo account</Link>
            <Link className="button-secondary" href="/courses">View courses</Link>
          </div>
        </div>
        <div className="hero-panel">
          <div className="dashboard-card">
            <div className="dashboard-top">
              <div>
                <span className="eyebrow">Platform flow</span>
                <h3>Student journey</h3>
              </div>
              <div className="score-ring"><span>76%</span></div>
            </div>
            <div className="task-list">
              <div className="task-item"><div><strong>1. Sign in</strong><small>Demo login now, Supabase-ready later</small></div><span className="status">Ready</span></div>
              <div className="task-item"><div><strong>2. Watch lessons</strong><small>Embed your own sample videos</small></div><span className="status">Ready</span></div>
              <div className="task-item"><div><strong>3. Unlock paid modules</strong><small>Stripe checkout route included</small></div><span className="status">Ready</span></div>
              <div className="task-item"><div><strong>4. Track progress</strong><small>Dashboard and quizzes included</small></div><span className="status">Ready</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <div>
            <span className="eyebrow">Courses</span>
            <h2>Start with free previews, then sell complete modules.</h2>
          </div>
          <Link className="text-link" href="/pricing">See pricing →</Link>
        </div>
        <div className="grid grid-3">
          {courses.map((course) => <CourseCard key={course.slug} course={course} />)}
        </div>
      </section>

      <section className="section alt-section">
        <div className="section-title">
          <div>
            <span className="eyebrow">What is built</span>
            <h2>Full MVP features.</h2>
          </div>
        </div>
        <div className="grid grid-3">
          <div className="card"><h3>Login + dashboard</h3><p className="muted">Demo login uses localStorage so you can test now. README explains how to switch to Supabase Auth for production.</p></div>
          <div className="card"><h3>Payment-ready checkout</h3><p className="muted">Stripe Checkout API route is included. Without Stripe keys it runs in safe demo checkout mode.</p></div>
          <div className="card"><h3>Video lesson system</h3><p className="muted">Each lesson supports an embed URL. Replace placeholders with your own YouTube/Vimeo/VdoCipher/Bunny/Mux links.</p></div>
          <div className="card"><h3>Locked modules</h3><p className="muted">Free lessons are visible. Paid lessons show an unlock screen until the student enrolls.</p></div>
          <div className="card"><h3>Quizzes</h3><p className="muted">Starter diagnostics save results in the browser and display them in progress pages.</p></div>
          <div className="card"><h3>Vercel deployment</h3><p className="muted">The project is ready to push to GitHub and import into Vercel with environment variables.</p></div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <div>
            <span className="eyebrow">Roadmap</span>
            <h2>Suggested student plan.</h2>
          </div>
        </div>
        <div className="roadmap">
          {roadmap.slice(0, 4).map((item) => (
            <div className="roadmap-item card" key={item.week}>
              <div className="week-badge">{item.week}</div>
              <div><h3>{item.title}</h3><p className="muted">{item.focus}</p><div className="pill-row">{item.tasks.map((task) => <span className="pill" key={task}>{task}</span>)}</div></div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
