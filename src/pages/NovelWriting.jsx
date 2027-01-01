import { ArrowRight, BookOpen, Feather, Layers3, PencilLine } from 'lucide-react'
import { Link } from 'react-router-dom'

const writingStages = [
  {
    number: '01',
    icon: Layers3,
    title: 'Find the shape',
    description:
      'Collect loose ideas, questions and details until a story begins to take form.'
  },
  {
    number: '02',
    icon: Feather,
    title: 'Build a world',
    description:
      'Give characters, places and the rules of their world enough room to feel real.'
  },
  {
    number: '03',
    icon: PencilLine,
    title: 'Write, then rewrite',
    description:
      'Get the draft down, come back with fresh eyes and keep working until it feels true.'
  }
]

export default function NovelWriting() {
  return (
    <main className="page novel-page">
      <section className="novel-hero container">
        <div className="novel-hero-copy">
          <div className="eyebrow">
            STORIES IN THE MAKING
          </div>

          <h1>
            A quieter kind of
            <br />
            <span>world-building.</span>
          </h1>

          <p>
            Outside of technical projects, I enjoy creating stories:
            following an idea, getting to know its characters and
            discovering the world around them one page at a time.
          </p>

          <p>
            This is my little corner for the craft and process of
            novel writing. As a story becomes ready to share, its
            notes and progress can find a home here.
          </p>

          <div className="novel-signoff">
            <BookOpen size={18} />
            <span>Ideas first. The story follows.</span>
          </div>
        </div>

        <aside className="novel-notebook" aria-label="A note from the writing desk">
          <div className="novel-notebook-top">
            <span>THE WRITING DESK</span>
            <BookOpen size={17} />
          </div>

          <div className="novel-notebook-page">
            <span className="novel-note-label">A NOTE TO SELF</span>
            <blockquote>
              “Start with a question you can’t stop thinking about.”
            </blockquote>
            <div className="novel-note-rule" />
            <p>
              Characters, places, small details — let them lead somewhere
              unexpected.
            </p>
            <span className="novel-note-mark">— draft notes</span>
          </div>
        </aside>
      </section>

      <section className="novel-process container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              THE PROCESS
            </div>
            <h2>How a story finds its way</h2>
          </div>
        </div>

        <div className="novel-process-grid">
          {writingStages.map(({ number, icon: Icon, title, description }) => (
            <article className="novel-process-card" key={number}>
              <div className="novel-process-card-top">
                <span>{number}</span>
                <Icon size={20} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container novel-cta">
        <div>
          <div className="eyebrow">
            ANOTHER CREATIVE CORNER
          </div>
          <h2>Sometimes the story is already in the frame.</h2>
        </div>

        <Link className="btn secondary" to="/photography">
          Visit photography
          <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  )
}
