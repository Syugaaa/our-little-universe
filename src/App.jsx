import React, { useMemo, useRef, useState } from "react";
import {
  Heart,
  Music2,
  Pause,
  Sparkles,
  LockKeyhole,
  X,
  Camera,
  CalendarDays,
  Stars,
  ChevronDown,
} from "lucide-react";
import { couple, gallery, memories, quiz } from "./content";


function Photo({ src, caption, className = "", isModal = false }) {
  const [failed, setFailed] = useState(false);

  const isVideo = src.toLowerCase().endsWith(".mp4");

  return (
    <div className={`photo-frame ${className}`}>
      {!failed ? (
        isVideo ? (
          <video
            src={src}
            aria-label={caption || "A memory"}
            autoPlay
            loop
            muted
            playsInline
            controls={isModal}
            onError={() => setFailed(true)}
          />
        ) : (
          <img
            src={src}
            alt={caption || "A memory"}
            onError={() => setFailed(true)}
          />
        )
      ) : (
        <div className="photo-placeholder">
          <Camera size={25} />
          <span>Taruh fotomu di sini</span>
          <small>{src.split("/").pop()}</small>
        </div>
      )}

      {caption && <p className="photo-caption">{caption}</p>}
    </div>
  );
}

function App() {
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  const [letterOpen, setLetterOpen] = useState(false);
  const [secretOpen, setSecretOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [answers, setAnswers] = useState({});
  const [quizDone, setQuizDone] = useState(false);

  async function toggleMusic() {
    if (!audioRef.current) return;

    if (musicOn) {
      audioRef.current.pause();
      setMusicOn(false);
      return;
    }

    try {
      await audioRef.current.play();
      setMusicOn(true);
    } catch {
      setMusicOn(false);
      alert("Tambahkan file public/music/our-song.mp3 terlebih dahulu ya ♡");
    }
  }

  const daysTogether = useMemo(() => {
    const start = new Date(`${couple.anniversary}T00:00:00`);
    if (Number.isNaN(start.getTime())) return null;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return Math.max(0, Math.floor((today - start) / 86400000));
  }, []);

  const nextAnniversary = useMemo(() => {
    if (!couple.anniversary) return null;

    const [year, month, day] = couple.anniversary.split("-").map(Number);
    if (!year || !month || !day) return null;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let next = new Date(today.getFullYear(), month - 1, day);
    if (next < today) {
      next = new Date(today.getFullYear() + 1, month - 1, day);
    }

    return Math.ceil((next - today) / 86400000);
  }, []);

  const correct = quiz.filter((question, index) => {
    return answers[index] === question.answer;
  }).length;

  return (
    <main>
      <div className="grain" />

      <nav className="nav">
        <a className="brand" href="#home">
          <Heart size={16} fill="currentColor" />
          our little universe
        </a>

        <div className="nav-links">
          <a href="#story">our story</a>
          <a href="#gallery">the gallery</a>
          <a href="#letter">a letter</a>
        </div>

        <button
          className={`music-button ${musicOn ? "playing" : ""}`}
          onClick={toggleMusic}
          aria-label="Toggle music"
        >
          {musicOn ? <Pause size={15} /> : <Music2 size={15} />}
          <span>{musicOn ? "pause" : "our song"}</span>
        </button>
      </nav>

      {/* HERO */}
      <section className="hero section" id="home">
        <div className="hero-sticker sticker-one">made with ♡</div>
        <div className="hero-sticker sticker-two">
          little memories
          <br />
          big feelings
        </div>

        <div className="hero-intro">
          <p className="eyebrow">
            <Sparkles size={13} />
            A tiny website, a whole lot of love
          </p>

          <h1>
            For you,
            <br />
            <em>{couple.herName}.</em>
          </h1>

          <p className="hero-copy">{couple.intro}</p>

          <a className="pill-link" href="#story">
            let's take a little walk <ChevronDown size={15} />
          </a>
        </div>

        <div className="hero-collage">
          <span className="hero-sparkle sparkle-left">✳</span>
          <span className="doodle-heart">♡</span>

          <div className="hero-photo-wrap">
            <div className="tape tape-a" />
            <Photo
              src="/photos/cover.jpg"
              caption="my favorite human ♡"
              className="hero-photo"
            />
          </div>

          <div className="hero-note">
            if I could keep
            <br />
            one moment,
            <br />
            it'd be with you.
          </div>

          <span className="hero-sparkle sparkle-right">✧</span>
        </div>

        <div className="hero-bottom">
          SCROLL SLOWLY · THERE'S LOVE IN EVERY LITTLE DETAIL
        </div>
      </section>

      {/* ANNIVERSARY COUNTER */}
      <section className="counter-wrap">
        <div className="counter-card">
          <span className="eyebrow">AND THE STORY KEEPS GOING</span>
          <div className="counter-number">
            {daysTogether === null
              ? "♡"
              : daysTogether.toLocaleString("id-ID")}
          </div>
          <p>days of having you in my life</p>
          <div className="counter-divider">
            <span>✳</span>
          </div>
          <div className="next-date">
            <CalendarDays size={15} />
            {nextAnniversary === null
              ? "Set tanggal anniversary di content.js"
              : `${nextAnniversary} days until our next anniversary`}
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="section story-section" id="story">
        <div className="section-heading">
          <span className="eyebrow">CHAPTER ONE · HOW IT ALL BEGAN</span>
          <h2>
            Our little <em>story.</em>
          </h2>
          <p>Some dates become memories. Some people become home.</p>
        </div>

        <div className="timeline">
          {memories.map((item, index) => (
            <article
              className={`memory ${index % 2 ? "right" : ""}`}
              key={`${item.title}-${index}`}
            >
              <div className="memory-copy">
                <span className="memory-date">{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
                <span className="memory-tag">♡ {item.tag}</span>
              </div>

              <Photo
                src={item.photo}
                caption={item.date}
                className="memory-photo"
              />

              <span className="timeline-dot">
                {String(index + 1).padStart(2, "0")}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* PHOTO GALLERY */}
      <section className="section gallery-section" id="gallery">
        <div className="section-heading">
          <span className="eyebrow">CHAPTER TWO · MY FAVORITE VIEW</span>
          <h2>
            A gallery of <em>you.</em>
          </h2>
          <p>Little snapshots I wish I could keep in my pocket.</p>
        </div>

        <div className="gallery-grid">
          {gallery.map((photo, index) => (
            <button
              className={`gallery-item gallery-${index + 1}`}
              key={photo.src}
              onClick={() => setSelectedPhoto(photo)}
              aria-label={`Open photo ${index + 1}`}
            >
              <Photo src={photo.src} caption={photo.caption} />
              <span className="gallery-index">
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* MINI QUIZ */}
      <section className="section quiz-section">
        <div className="quiz-card">
          <span className="eyebrow">
            <Stars size={13} /> A LITTLE GAME FOR US
          </span>

          <h2>
            How well do you
            <br />
            <em>know our little world?</em>
          </h2>

          {!quizDone ? (
            <div className="quiz-questions">
              {quiz.map((question, index) => (
                <div className="quiz-question" key={question.question}>
                  <p>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {question.question}
                  </p>

                  <div className="quiz-options">
                    {question.choices.map((choice, choiceIndex) => (
                      <button
                        key={choice}
                        className={
                          answers[index] === choiceIndex ? "chosen" : ""
                        }
                        onClick={() =>
                          setAnswers({
                            ...answers,
                            [index]: choiceIndex,
                          })
                        }
                      >
                        {choice}
                      </button>
                    ))}
                  </div>

                  {answers[index] !== undefined && (
                    <small className="answer-hint">
                      {answers[index] === question.answer
                        ? "Hehe, kamu tahu aku ♡"
                        : "Hmm, coba pikirin lagi ya :)"}
                    </small>
                  )}
                </div>
              ))}

              <button
                className="dark-pill"
                disabled={Object.keys(answers).length !== quiz.length}
                onClick={() => setQuizDone(true)}
              >
                check our answers ♡
              </button>
            </div>
          ) : (
            <div className="quiz-result">
              <div className="result-heart">♡</div>
              <h3>
                {correct} / {quiz.length} correct!
              </h3>
              <p>
                {correct === quiz.length
                  ? "You know our little world by heart."
                  : "Yang penting kita terus bikin cerita baru bersama."}
              </p>
              <button
                className="text-button"
                onClick={() => {
                  setAnswers({});
                  setQuizDone(false);
                }}
              >
                play again
              </button>
            </div>
          )}
        </div>
      </section>

      {/* LOVE LETTER */}
      <section className="section letter-section" id="letter">
        <div className="letter-deco">✳</div>
        <span className="eyebrow">
          CHAPTER THREE · SOMETHING FROM MY HEART
        </span>
        <h2>
          One little <em>letter.</em>
        </h2>
        <p className="letter-intro">
          Ada beberapa hal yang lebih enak disampaikan lewat tulisan.
        </p>

        <button
          className="envelope"
          onClick={() => setLetterOpen(true)}
          aria-label="Open love letter"
        >
          <div className="envelope-heart">
            <Heart fill="currentColor" size={26} />
          </div>
          <span>for your eyes only</span>
          <small>tap to open ♡</small>
        </button>
      </section>

      {/* SECRET MESSAGE */}
      <section className="secret-section">
        <div className="secret-inner">
          <LockKeyhole size={18} />

          <div>
            <span className="eyebrow">PSSST… A SECRET</span>
            <h2>There's one more thing.</h2>
            <p>A little message hidden just for you.</p>
          </div>

          <button
            className="outline-pill"
            onClick={() => setSecretOpen(!secretOpen)}
          >
            {secretOpen ? "hide it" : "reveal my secret"} ♡
          </button>

          {secretOpen && (
            <div className="secret-message">
              Kalau aku bisa mengulang satu hal, aku tetap akan memilih untuk
              mengenal kamu. No second thoughts. ♡
            </div>
          )}
        </div>
      </section>

      <footer>
        <Heart size={14} fill="currentColor" />
        made with all my love <span>·</span> {couple.yourName}
        <span>·</span> forever & always
      </footer>

      {/* LOVE LETTER MODAL */}
      {letterOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setLetterOpen(false)}
        >
          <div
            className="letter-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setLetterOpen(false)}
              aria-label="Close letter"
            >
              <X size={18} />
            </button>

            <span className="eyebrow">A LETTER FOR YOU</span>
            <div className="letter-paper">
              <div className="letter-flower">✿</div>
              <h2>Dear {couple.herName},</h2>
              <p>{couple.letter}</p>
              <div className="letter-sign">with love, always ♡</div>
            </div>
          </div>
        </div>
      )}

      {/* PHOTO MODAL */}
      {selectedPhoto && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="photo-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo"
            >
              <X size={18} />
            </button>
            <Photo
               src={selectedPhoto.src}
              caption={selectedPhoto.caption}
               isModal
            />
          </div>
        </div>
      )}

      <audio ref={audioRef} src="/music/our-song.mp3" loop />
    </main>
  );
}

export default App;
