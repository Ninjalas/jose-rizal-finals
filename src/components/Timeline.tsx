import {
  RIZAL_EVENTS,
  RIZAL_IMAGE_CREDITS,
  RIZAL_SOURCES,
} from "../data/rizal-life";

function Timeline() {
  return (
    <section className="rizal-timeline" id="timeline" aria-labelledby="timeline-heading" tabIndex={-1}>
      <header className="rizal-timeline__header">
        <h2 id="timeline-heading">Rizal, date by date</h2>
        <p className="rizal-timeline__period">1861–1896</p>
        <p className="rizal-timeline__intro">
          {RIZAL_EVENTS.length} moments trace a life from family and education to exile, execution,
          and national memory. Read each event alongside its historical context and source note.
        </p>
        <p className="rizal-timeline__question">
          <strong>Guiding question</strong>
          How did Rizal’s experiences, writings, achievements, and sacrifices shape Filipino national
          identity and ideas of heroism (kabayanihan)?
        </p>
        <p className="rizal-timeline__draft">
          Working synthesis of the three supplied PDFs, not an independently verified history.
          Interpretations and disputed details are identified for review.
        </p>
        <a className="rizal-timeline__book-link" href="#body-book">
          Return to the notebook <span aria-hidden="true">↗</span>
        </a>
      </header>

      <ol className="rizal-timeline__list" aria-label="Timeline of José Rizal’s life from 1861 to 1896">
        {RIZAL_EVENTS.map((event) => (
          <li className="rizal-timeline__entry" key={event.id}>
            <div className="rizal-timeline__date">
              <time dateTime={event.dateTime}>{event.date}</time>
              <span>{event.place}</span>
            </div>
            <article className="rizal-timeline__story">
              <p className="rizal-timeline__thread">{event.thread}</p>
              <h3>{event.title}</h3>
              <p>{event.summary}</p>
              <p className="rizal-timeline__meaning">
                <strong>Why it matters</strong>
                {event.significance}
              </p>
              {event.reviewNote ? (
                <p className="rizal-timeline__review">
                  <strong>Review note</strong>
                  {event.reviewNote}
                </p>
              ) : null}
              <details className="rizal-timeline__references">
                <summary>Source notes</summary>
                <ul>
                  {event.sourceIds.map((sourceId) => {
                    const source = RIZAL_SOURCES[sourceId];
                    const page = event.sourcePages[sourceId];
                    const label = `${source.label}${page ? `, p. ${page}` : ""}`;
                    const href = "href" in source ? source.href : undefined;
                    return (
                      <li key={sourceId}>
                        {href ? (
                          <a href={href} target="_blank" rel="noreferrer">
                            {label}
                          </a>
                        ) : (
                          <span>{label}</span>
                        )}
                        <span>{source.kind}</span>
                      </li>
                    );
                  })}
                </ul>
              </details>
            </article>
          </li>
        ))}
      </ol>

      <section className="rizal-timeline__reflection" aria-labelledby="rizal-reflection-heading">
        <h3 id="rizal-reflection-heading">Build your interpretation</h3>
        <p>
          Use the events and source notes to make an evidence-based argument. Separate what a source
          records from what you infer about Rizal’s motives, influence, and legacy.
        </p>
        <ul>
          <li>
            Which forms of service—education, writing, medicine, or community work—appear across
            Rizal’s life? What evidence shows their effects?
          </li>
          <li>
            How did his novels and historical research contribute to debates about Filipino identity
            and social reform?
          </li>
          <li>
            What evidence supports calling Rizal a hero, and how should we distinguish his choices
            from those of the revolutionaries?
          </li>
        </ul>
      </section>

      <footer className="rizal-timeline__credits">
        <h3>Source documents and image credits</h3>
        <p>
          The chronology is drawn from the supplied PDFs. They are working materials, not
          independent verification; check claims against primary records and institutional
          sources before publication.
        </p>
        <ul>
          {Object.entries(RIZAL_SOURCES).map(([id, source]) => (
            <li key={id}>
              {"href" in source && source.href ? (
                <a href={source.href} target="_blank" rel="noreferrer">
                  {source.label}
                </a>
              ) : (
                <span>{source.label}</span>
              )}
              <span>{source.kind}</span>
            </li>
          ))}
          {RIZAL_IMAGE_CREDITS.map((credit) => (
            <li key={credit.label}>
              {credit.href ? (
                <a href={credit.href} target="_blank" rel="noreferrer">
                  {credit.label}
                </a>
              ) : (
                <span>{credit.label}</span>
              )}
              <span>{credit.note}</span>
            </li>
          ))}
        </ul>
      </footer>
    </section>
  );
}

export default Timeline;
