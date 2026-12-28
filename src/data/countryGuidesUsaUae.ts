import type { CountryGuideContent } from '@/data/countryGuideTypes';

export const countryGuidesUsaUae: Record<string, CountryGuideContent> = {
  'online-quran-classes-uae': {
    country: 'United Arab Emirates',
    title: 'Online Quran Classes in the UAE: A Guide for Expat and Local Families',
    description:
      'Practical guidance for UAE households considering remote Quran lessons, including Gulf Standard Time scheduling, international-school routines, USD pricing context, tutor requests, trials, safeguarding, and progress review.',
    reviewedDate: '15 July 2026',
    sections: [
      {
        id: 'uae-remote-service',
        heading: 'What service does NoorPath provide to families in the UAE?',
        directAnswer:
          'NoorPath provides one-to-one Quran tuition through online lessons for learners in the UAE. It is a remote-only service, not a UAE learning centre, home-tutoring agency, or local branch. Families request a course, an appropriate tutor match, and a workable online schedule.',
        paragraphs: [
          'This service distinction should shape the family’s decision from the outset. The learner joins from home or another suitable private setting using an internet-connected device, while the tutor teaches remotely. NoorPath should not be understood as operating a physical classroom in Dubai, Abu Dhabi, Sharjah, or another emirate, and online availability does not imply a UAE legal entity or locally based tutor. Families specifically seeking face-to-face lessons should compare local providers separately.',
          'UAE households are diverse. A learner may already attend mosque classes, receive family instruction, study Arabic at school, or have no formal experience. Expat families may also be maintaining a routine through moves between countries. Sharing that context helps distinguish revision from new learning and helps NoorPath consider a suitable course and tutor match without assuming that residence, nationality, or age determines ability.',
        ],
        bullets: [
          'Delivery is online and one-to-one.',
          'There are no in-person visits or claimed UAE branches.',
          'Tutor location should not be inferred from the learner’s location.',
          'Existing school, mosque, or family learning can be described during the enquiry.',
        ],
      },
      {
        id: 'uae-gst-scheduling',
        heading: 'How should lessons be scheduled in GST, UTC+4?',
        paragraphs: [
          'The UAE uses Gulf Standard Time, GST, at UTC+4 throughout the year. Because UAE clocks do not make a seasonal daylight saving change, a family’s local appointment can remain steady while a tutor or scheduling system elsewhere changes offset. Confirm that every proposed slot is stated in UAE local time and ask whether the displayed recurring time will remain the same when clocks change in another country.',
          'A dependable schedule starts with the real household evening. School buses, commutes, after-school clubs, Maghrib and Isha routines, dinner, and bedtime can compress the period that looks open on paper. A lesson immediately after a long journey home may not suit a tired child. Some families prefer an early morning weekend session; others need weekday evenings because weekends include outings, mosque activities, or family commitments.',
        ],
        table: {
          headers: ['Scheduling factor', 'Useful confirmation'],
          rows: [
            ['UAE local time', 'The recurring day and time shown explicitly in GST, UTC+4'],
            ['Overseas clock changes', 'Whether the learner’s UAE time remains fixed'],
            ['School and commute', 'A realistic buffer before the child needs to concentrate'],
            ['Holiday travel', 'The applicable policy for changes, pauses, or missed lessons'],
          ],
        },
      },
      {
        id: 'uae-school-expat-routines',
        heading: 'How can lessons fit international-school and expat-family routines?',
        paragraphs: [
          'International schools in the UAE follow different curricula, calendars, weekend arrangements, and term dates. British, American, IB, Indian, and other school communities may have different assessment periods and holiday patterns, while individual schools set their own daily schedules. A family should plan around its actual calendar rather than expect a single “UAE school” routine. The child’s bus journey can be as important as dismissal time.',
          'Expat households may also coordinate shift work, regional travel, visits from relatives, and summers spent in another country. Choose a lesson time that survives an ordinary week, then identify predictable periods when the routine will change. If parents work on different schedules, decide who is responsible for joining support, supervision, and communication with NoorPath. Clear ownership reduces missed sessions caused by assumptions between adults.',
        ],
      },
      {
        id: 'uae-course-routing',
        heading: 'How should a UAE learner be routed to the right course?',
        paragraphs: [
          'Residence in an Arabic-speaking country does not establish a learner’s Quran reading level. Some children speak Arabic but need structured reading or Tajweed support; others study Arabic at school without confidently decoding Quranic text; many expat learners use English as their main instructional language. Course routing should be based on a practical view of current skill, previous learning, age-appropriate concentration, and the family’s intended focus.',
          'Describe what the learner can do independently. Can they identify letters in different forms, read with vowel marks, join words, recite familiar surahs only from memory, or apply named Tajweed rules while reading unfamiliar lines? For memorisation, state both new learning and revision needs. For Islamic studies, ask what content and level the proposed course covers. Specific examples are more useful than labels such as beginner, intermediate, or advanced.',
          'Families can request English-language instruction when making the enquiry. That request is subject to tutor matching and availability; it should not be presented as an automatic feature for every course, time, or tutor. The same principle applies to gender preferences, teaching style, or experience with a particular age group. State priorities clearly, then confirm what has actually been matched before committing.',
        ],
        bullets: [
          'Reading foundations: letters, sounds, vowel marks, joining, and basic decoding.',
          'Recitation and Tajweed: audible accuracy, rule knowledge, and practical application.',
          'Memorisation support: new portions, revision cycle, and recall without prompting.',
          'Islamic learning: available topics, teaching language, age suitability, and materials.',
        ],
      },
      {
        id: 'uae-tutor-language',
        heading: 'What should families confirm about tutors and teaching language?',
        paragraphs: [
          'A useful tutor evaluation focuses on teaching evidence. During a trial or early lesson, notice whether the tutor first listens, identifies the actual difficulty, demonstrates a correction, and asks the learner to try again. Clear pacing and respectful feedback matter, particularly when a child is switching between languages at school and home. A friendly introduction is welcome, but it is not enough to establish instructional fit.',
          'If English is the preferred teaching language, phrase it as a matching requirement and ask NoorPath to confirm the result. “English-speaking” can mean different levels of explanation, so the family should observe whether the learner understands instructions and can ask questions comfortably. Families may also state another language preference, but no particular language, accent, nationality, gender, or tutor location should be assumed available.',
        ],
      },
      {
        id: 'uae-trial',
        heading: 'How can a family use the trial to make a sound decision?',
        directAnswer:
          'Treat the trial as a practical check of placement, communication, tutor fit, lesson technology, and the child’s willingness to engage. Share the learner’s real starting point beforehand, observe part of the session where appropriate, and ask what course and next step are proposed before making a longer commitment.',
        paragraphs: [
          'Prepare a concise learner profile: age, prior Quran study, ability to read independently, current memorisation, preferred teaching language, relevant learning needs, and available GST times. This helps the session begin at an informative level. If the learner is nervous, say so; a quiet first response should not automatically be mistaken for lack of knowledge. Likewise, reciting a familiar memorised passage does not necessarily demonstrate reading ability.',
          'During the session, look for a meaningful sample of instruction rather than entertainment or a sales presentation. The tutor should have an opportunity to hear or see the learner attempt a task, offer feedback, and check the response. The parent can consider clarity, pace, rapport, technical quality, and whether the proposed material matches the stated goal. No short session can prove a future outcome.',
        ],
      },
      {
        id: 'uae-aed-usd-pricing',
        heading: 'How should UAE families interpret USD prices and AED spending?',
        paragraphs: [
          'NoorPath publishes its prices in US dollars, not as fixed AED prices. A UAE family may naturally budget in dirhams, but any AED figure calculated from a displayed USD amount is a planning estimate rather than NoorPath’s published price. The amount ultimately shown by a bank or card provider can reflect its conversion method, timing, and any applicable charges. Confirm the current USD total at checkout or in the written offer.',
          'To compare options fairly, identify what each amount buys. Record the lesson length, number of lessons, billing cadence, one-to-one or group format, and any stated inclusions. Then estimate the AED impact using the family’s own payment information. Avoid comparing a monthly package with a per-lesson figure without converting both to a common basis, and do not assume that two providers use the same definition of a lesson.',
          'Before you pay, read the rules for missed lessons, rescheduling, tutor changes, pauses, cancellation and refunds. Families who travel frequently should pay particular attention to whether their expected holiday pattern fits those rules. Save the confirmed details, because a verbal impression is harder to resolve later than a clear record.',
        ],
        table: {
          headers: ['Cost item', 'How to assess it'],
          rows: [
            ['Published price', 'Use NoorPath’s current USD amount as the source figure'],
            ['AED budget estimate', 'Check the family’s payment provider and conversion treatment'],
            ['Comparable lesson cost', 'Normalise duration, frequency, format, and inclusions'],
            ['Overall value', 'Include schedule, tutor fit, terms, support, and teaching evidence'],
          ],
        },
      },
      {
        id: 'uae-safeguarding',
        heading: 'How should parents manage safeguarding in remote lessons?',
        paragraphs: [
          'Remote learning still requires active adult oversight. A parent or guardian should know the tutor identity provided for the lesson, the scheduled time, the joining method, and the official route for raising concerns. Younger children should generally use the device in an appropriate observable area with an adult available. Supervision can be adjusted to age and need, but the parent should remain aware of how and when contact occurs.',
          'Set communication boundaries before lessons begin. Children should use the agreed platform and should not independently share a personal number, home address, school details, travel plans, passwords, or private social-media account. Any request to move communication outside approved channels or to arrange undisclosed contact should be brought to the parent and NoorPath. Simple rules help children recognise unusual situations without making them anxious.',
        ],
      },
      {
        id: 'uae-progress',
        heading: 'How can expat families maintain and review progress?',
        paragraphs: [
          'A portable learning record is valuable for families who change schools, homes, or countries. Keep a simple note of the course, starting material, pages or passages covered, current revision, recurring pronunciation issues, and tutor feedback. The record need not be formal. Its purpose is to preserve continuity when routines change and to help the family explain what the learner has actually mastered rather than relying on months attended.',
          'Agree on observable indicators relevant to the course. A beginner might identify and join letters more accurately; a developing reader might need fewer prompts on unfamiliar text; a Tajweed learner might apply a studied rule beyond a rehearsed example; a memorisation learner might recall assigned material after spaced revision. These signs are more informative than a guaranteed timetable, which responsible instruction cannot offer.',
        ],
        bullets: [
          'Keep the baseline and current objective visible.',
          'Record assigned practice and recurring difficulties.',
          'Review the schedule after school, travel, or household changes.',
          'Ask for specific feedback and the next observable skill.',
          'Reassess course or tutor fit when evidence supports it.',
        ],
      },
      {
        id: 'uae-comparison',
        heading: 'How should UAE families compare NoorPath with other learning choices?',
        paragraphs: [
          'Compare the problem each option solves. NoorPath offers remote one-to-one tuition. A mosque circle may provide local community and group learning; a UAE learning centre may offer face-to-face structure; a private home tutor may reduce screen time; a self-paced resource may suit irregular travel. These are not interchangeable products, and a feature that benefits one household may be a drawback for another.',
          'For a useful shortlist, decide whether online-only delivery is acceptable, which GST times are realistic, what teaching language is needed, which course fits the learner, and what level of parental supervision is possible. Add the family’s USD-to-AED budgeting method and travel pattern. Then verify each provider’s actual lesson format, tutor information, schedule, trial, technology, and current commercial terms.',
          'Be cautious with claims that are difficult to substantiate. A large stated learner count, a broad promise of qualified tutors, an unspecified local presence, or selected testimonials should not replace direct evaluation. Ask for the evidence that matters to the family, observe teaching during the trial, and avoid assuming that a UAE-facing page means a UAE branch, locally resident tutor, or local regulatory status.',
        ],
        table: {
          headers: ['Comparison area', 'Evidence to use'],
          rows: [
            ['Delivery', 'Remote or in-person, individual or group, and required supervision'],
            ['Tutor fit', 'Observed explanation, correction, language, pacing, and boundaries'],
            ['Practicality', 'GST schedule, school commute, travel, device, and connection'],
            ['Plans and terms', 'Published currency, equivalent lesson basis, and current terms'],
            ['Learning fit', 'Starting level, course objective, practice, and review method'],
          ],
        },
      },
    ],
  },
};
