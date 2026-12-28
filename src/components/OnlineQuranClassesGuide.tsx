import Link from "next/link";
import { CANCELLATION_NOTICE_DAYS, RESCHEDULE_NOTICE_HOURS, TRIAL, TRIAL_OFFER } from "@/lib/academyFacts";

export default function OnlineQuranClassesGuide() {
  return (
    <article id="guide" className="article-body">
      <section id="what-are-online-quran-classes">
        <h2>What should happen in a private lesson?</h2>
        <p id="how-online-learning-works">In a NoorPath lesson, one learner reads with one tutor over a video call. Bring the book or page you usually use. If you are starting from scratch, say so when you request a trial. You can begin with just a few letters.</p>
        <p id="benefits">A useful correction has a second step. If a learner stretches a short vowel, the teacher can model the shorter sound. Then the learner tries a different word with the same mark. That second attempt tells both of you whether the correction made sense.</p>
      </section>
      <section id="courses">
        <h2>Which class fits the learner?</h2>
        <ul>
          <li><Link href="/courses/noorani-qaida-online">Noorani Qaida</Link> suits a reader who still has to work out letters, vowels or joined shapes. Try a <Link href="/noorani-qaida">free reading exercise</Link> together first.</li>
          <li><Link href="/nazra-quran-online">Quran reading</Link> gives you practice following the page when you recognise the letters but lose your place in a verse.</li>
          <li><Link href="/learn-tajweed-online">Tajweed</Link> is helpful when you can follow a line and want feedback on a particular sound, length or stopping point.</li>
          <li><Link href="/hifz-quran-online">Hifz</Link> needs time for old passages as well as new ones. Bring a list of what you remember and what you have to relearn.</li>
        </ul>
        <p id="kids-and-adults">For <Link href="/online-quran-classes-for-kids">a young child</Link>, tell the tutor how long they usually stay engaged. For <Link href="/online-quran-classes-for-adults">an adult returning to study</Link>, bring a passage you want to read comfortably on your own. You can also <Link href="/female-quran-teacher-online">request a female tutor</Link>.</p>
      </section>
      <section id="choose-a-teacher">
        <h2>How can I tell whether a tutor is a good fit?</h2>
        <p>NoorPath offers {TRIAL_OFFER}. You can use each visit to answer a different question. The following is a suggested checklist for families.</p>
        <ol id="step-by-step">
          <li><strong>Can the tutor find the starting point?</strong> Bring one familiar line and one unfamiliar line. Ask which part the learner read independently and which part needed help.</li>
          <li><strong>Does the correction help?</strong> Return to a tricky word. Ask the tutor to show you exactly what to listen for. Notice whether the learner has time to try again without being interrupted.</li>
          <li><strong>Can we continue at home?</strong> Ask for one specific task and a way to check it. Try explaining the task back to the teacher before deciding on a weekly timetable.</li>
        </ol>
        <p id="mistakes">If you do not read Arabic yourself, try asking “Which line should I point to? How long should we spend on it? What should I leave for you to correct?” You can support the routine without judging pronunciation.</p>
        <p>See <Link href="/our-tutors">how tutors are matched</Link> and <Link href="/blog/how-to-know-if-online-quran-tutor-is-good">what to watch for during a trial</Link>.</p>
      </section>
      <section id="progress">
        <h2>What counts as progress after a week?</h2>
        <p id="practical-recommendations">Choose one task and make a note of the help needed. For example, “On Monday I read the first sound for her. On Thursday she read it after I pointed to the vowel. On Saturday she found it herself in a new word.” Moving from a spoken prompt to a visual cue is progress even if the page number stays the same.</p>
        <p>When a passage is easy during class and gone the next day, try <Link href="/blog/child-forgets-quran-between-classes">a short recall exercise between lessons</Link>.</p>
      </section>
      <section id="comparison">
        <h2>Would a different format work better?</h2>
        <p>For a child who learns best beside friends, a local group may be a better fit. If you just need to recognise letters, begin with the <Link href="/noorani-qaida/games">free games</Link>. Private lessons are most useful when the learner needs someone to listen closely, slow down or adapt the next exercise.</p>
      </section>
      <section id="faq">
        <h2>Before you book</h2>
        <h3 id="country-guidance">Can we keep the same time each week?</h3>
        <p>Send your city, two possible days and a local time window for each. Ask which slot can continue after the trial, particularly around clock changes. NoorPath confirms a time after checking availability.</p>
        <h3>May I sit in with my child?</h3>
        <p>Yes. A parent or guardian books the trial and remains the main contact. You can stay in the lesson or nearby. Read the <Link href="/safeguarding">safeguarding policy</Link> before the first call.</p>
        <h3>Does a trial start a paid plan?</h3>
        <p>No. The {TRIAL.classes} sessions are free and require no card. Compare the <Link href="/pricing">monthly plans and sibling discounts</Link> before enrolling. To move a lesson, give at least {RESCHEDULE_NOTICE_HOURS} hours’ notice. A replacement time depends on availability.</p>
        <p id="sources-heading">To stop a paid plan, give {CANCELLATION_NOTICE_DAYS} days’ notice before your next billing date. Check the <Link href="/terms-of-service">enrolment terms</Link> and <Link href="/refund-policy">refund window</Link>.</p>
      </section>
    </article>
  );
}
