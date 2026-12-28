/** Short, plain guides for country pages. Text may use **bold** and [label](href). */
export type PlainBlock =
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export interface PlainGuide {
  title: string;
  reviewedDate: string;
  sections: { id: string; heading: string; blocks: PlainBlock[] }[];
  faqs: { q: string; a: string }[];
}

export const plainCountryGuides: Record<string, PlainGuide> = {
  "online-quran-classes-uk": {
    "title": "Online Quran Classes in the UK for Kids and Adults",
    "reviewedDate": "28 December 2026",
    "sections": [
      {
        "id": "uk-what-happens-in-the-first-lesson",
        "heading": "What happens in the first lesson?",
        "blocks": [
          {
            "type": "p",
            "text": "The tutor asks your child to read a little. It may be a few Arabic letters, a line of Qaida or a short passage. This shows where to begin."
          },
          {
            "type": "ul",
            "items": [
              "**New to Arabic letters:** start with [Noorani Qaida](/noorani-qaida).",
              "**Started Qaida at a mosque:** bring the book and continue from the same page.",
              "**Reads, but slowly:** practise joining words and reading short lines.",
              "**Reads well:** work on [Tajweed](/learn-tajweed-online), which means the rules for reading the Quran correctly."
            ]
          },
          {
            "type": "p",
            "text": "You can sit beside your child for the whole lesson. Before it ends, ask the tutor what to practise at home and for how long."
          }
        ]
      },
      {
        "id": "uk-which-lesson-time-works-after-school",
        "heading": "Which lesson time works after school?",
        "blocks": [
          {
            "type": "p",
            "text": "State schools in England are expected to offer [a school week of at least 32.5 hours](https://www.gov.uk/government/publications/length-of-the-school-week-minimum-expectation). Many children finish in the middle of the afternoon. Work backwards from the time your child is home, fed and calm."
          },
          {
            "type": "table",
            "head": [
              "Your child",
              "A time to try first",
              "Why"
            ],
            "rows": [
              [
                "Ages 4 to 6",
                "4:15 pm to 5:00 pm",
                "Before they become tired"
              ],
              [
                "Ages 7 to 10",
                "4:30 pm to 6:00 pm",
                "After a snack and before dinner"
              ],
              [
                "Secondary school",
                "6:00 pm to 8:00 pm",
                "After homework or clubs"
              ],
              [
                "Adults",
                "Before work, or after 8:00 pm",
                "When the house is quiet"
              ],
              [
                "Busy weekdays",
                "Saturday or Sunday morning",
                "No school the same day"
              ]
            ]
          },
          {
            "type": "p",
            "text": "These are ideas, not fixed class times. If your child attends a mosque class from 5:00 pm to 7:00 pm, keep those days free and choose a different day for the online lesson."
          }
        ]
      },
      {
        "id": "uk-what-could-a-normal-week-look",
        "heading": "What could a normal week look like?",
        "blocks": [
          {
            "type": "p",
            "text": "This is an example for an eight-year-old with two lessons a week."
          },
          {
            "type": "table",
            "head": [
              "Day",
              "What to do",
              "Time"
            ],
            "rows": [
              [
                "Monday",
                "Online lesson",
                "30 to 45 minutes"
              ],
              [
                "Tuesday",
                "Read the same lines to a parent",
                "5 minutes"
              ],
              [
                "Wednesday",
                "Play one [Qaida game](/noorani-qaida/games) or rest",
                "5 minutes"
              ],
              [
                "Thursday",
                "Online lesson",
                "30 to 45 minutes"
              ],
              [
                "Friday",
                "Repeat the sound the tutor corrected",
                "5 minutes"
              ],
              [
                "Weekend",
                "One short reading, then family time",
                "5 to 10 minutes"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Missed a day? Carry on the next day. Do not try to do two days of practice at once."
          }
        ]
      },
      {
        "id": "uk-what-changes-when-the-clocks-move",
        "heading": "What changes when the clocks move?",
        "blocks": [
          {
            "type": "p",
            "text": "The UK uses GMT in winter and BST in summer. In 2027 the clocks go forward on 28 March and back on 31 October."
          },
          {
            "type": "p",
            "text": "Your tutor may live in a country that changes its clocks on another date, or not at all. Ask us to record your lesson in UK time. Then check the time of the first lesson after each change."
          },
          {
            "type": "p",
            "text": "Winter also changes prayer times. In December, Maghrib comes in the middle of the afternoon in much of the UK. In June it is late in the evening. Tell us which prayer time you want to keep free."
          }
        ]
      },
      {
        "id": "uk-how-does-online-compare-with-a",
        "heading": "How does online compare with a local madrasah?",
        "blocks": [
          {
            "type": "p",
            "text": "Many families use both. A madrasah gives your child friends, a teacher in the room and a link with the local community. An online lesson gives your child a teacher who listens to one reader for the whole lesson."
          },
          {
            "type": "table",
            "head": [
              "What matters to you",
              "Online one-to-one",
              "Local madrasah"
            ],
            "rows": [
              [
                "Time reading aloud",
                "The whole lesson is for one child",
                "Shared between the children in the class"
              ],
              [
                "Travel",
                "None",
                "A journey on each class day"
              ],
              [
                "Friends and community",
                "Very little",
                "A real strength"
              ],
              [
                "Lesson time",
                "You choose",
                "Set by the class"
              ],
              [
                "Parent in the room",
                "Yes, if you wish",
                "Depends on the mosque"
              ]
            ]
          },
          {
            "type": "p",
            "text": "A local class may be the better first choice if your child learns well in a group and it is close to home. Online may suit you if your child waits a long time for a turn, or if the journey is hard to keep up."
          },
          {
            "type": "p",
            "text": "**Using both?** Tell the tutor which book and page the madrasah uses. The online lesson can then help with the same page and not confuse your child with a second method."
          }
        ]
      },
      {
        "id": "uk-how-do-you-check-a-tutor",
        "heading": "How do you check a tutor?",
        "blocks": [
          {
            "type": "p",
            "text": "Our tutors are certified, but not every tutor holds an Ijazah, which is permission from a teacher to teach a recitation. Ask us about the training of the tutor we suggest for you."
          },
          {
            "type": "p",
            "text": "In the trial, look for three things:"
          },
          {
            "type": "ol",
            "items": [
              "The tutor lets your child read and does not talk for most of the lesson.",
              "Corrections are kind and clear.",
              "Your child can repeat the corrected sound before moving on."
            ]
          },
          {
            "type": "p",
            "text": "You can ask for a female or male tutor. If your child is not comfortable, tell us and we will change the tutor. Please also read our [safeguarding page](/safeguarding) before the first lesson. The government also has a [safeguarding code for out-of-school settings](https://www.gov.uk/government/publications/keeping-children-safe-in-out-of-school-settings-code-of-practice). It is written for providers, but it shows what you can ask about any class."
          }
        ]
      },
      {
        "id": "uk-how-do-you-pay-from-the",
        "heading": "How do you pay from the UK?",
        "blocks": [
          {
            "type": "p",
            "text": "Plans are charged in US dollars. Your bank changes the amount into pounds and may add a fee. The [UK fees page](/online-quran-classes-uk-fees) explains this and shows the current plans. There is a discount when brothers or sisters join."
          },
          {
            "type": "p",
            "text": "You can cancel with 7 days' notice. You can ask for a refund within 7 days of your first paid class."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can my child continue from the page reached at the mosque?",
        "a": "Yes. Bring the Qaida or Quran to the trial and show the tutor the last page. The tutor listens first, because a child may need to repeat a few lines before going on."
      },
      {
        "q": "Do lessons continue in half term and the summer holidays?",
        "a": "They can. Choose to keep the same time, move it or pause before you travel. Please give 24 hours' notice to move a lesson."
      },
      {
        "q": "What if our mosque class is on the same evenings?",
        "a": "Choose another day for the online lesson. Weekend mornings are a good option when weekday evenings are full."
      },
      {
        "q": "Will my child follow the lesson if they only speak English?",
        "a": "Yes. Lessons can be explained in English. Urdu and Arabic are also available if you prefer."
      },
      {
        "q": "Can an adult in the UK start from the first letter?",
        "a": "Yes. Adults have their own private lesson and can start with the letters. See [Quran classes for adults](/online-quran-classes-for-adults)."
      },
      {
        "q": "Does NoorPath have a centre in London or Birmingham?",
        "a": "No. NoorPath teaches online only and has no office or classroom in the UK."
      }
    ]
  },
  "online-quran-classes-usa": {
    "title": "Online Quran Classes in the USA for Kids and Adults",
    "reviewedDate": "28 December 2026",
    "sections": [
      {
        "id": "usa-how-do-online-quran-classes-help",
        "heading": "How do online Quran classes help children?",
        "blocks": [
          {
            "type": "p",
            "text": "A child learns to read by reading aloud and being corrected. In a one-to-one lesson, your child does not wait for other children to finish."
          },
          {
            "type": "p",
            "text": "This can help when:"
          },
          {
            "type": "ul",
            "items": [
              "the weekend school is a long drive away",
              "your child is shy about reading in front of a class",
              "Sunday school teaches stories and manners, but there is little time for reading",
              "brothers and sisters are at different levels",
              "sport or music takes up Saturday morning"
            ]
          },
          {
            "type": "p",
            "text": "Children can start from age 4. Younger children do best with a parent close by. See [Quran classes for kids](/online-quran-classes-for-kids) for how lessons change with age."
          }
        ]
      },
      {
        "id": "usa-what-time-is-the-lesson-in",
        "heading": "What time is the lesson in your state?",
        "blocks": [
          {
            "type": "p",
            "text": "The same moment has a different time in each zone. Always give your city or state when you book."
          },
          {
            "type": "table",
            "head": [
              "Eastern (ET)",
              "Central (CT)",
              "Mountain (MT)",
              "Pacific (PT)"
            ],
            "rows": [
              [
                "4:30 pm",
                "3:30 pm",
                "2:30 pm",
                "1:30 pm"
              ],
              [
                "6:00 pm",
                "5:00 pm",
                "4:00 pm",
                "3:00 pm"
              ],
              [
                "7:30 pm",
                "6:30 pm",
                "5:30 pm",
                "4:30 pm"
              ],
              [
                "9:00 pm",
                "8:00 pm",
                "7:00 pm",
                "6:00 pm"
              ]
            ]
          },
          {
            "type": "p",
            "text": "New York, Georgia and most of Michigan use ET. Texas and Illinois mostly use CT. Colorado and Utah use MT. California and Washington use PT. Some states have two zones, so your city is the safest guide."
          },
          {
            "type": "p",
            "text": "**Clock changes in 2027:** most of the country moves forward on March 14 and back on November 7. Hawaii and most of Arizona do not change. If you live there, check your lesson time after both dates, because the gap with other states moves by an hour."
          }
        ]
      },
      {
        "id": "usa-which-after-school-time-should-you",
        "heading": "Which after-school time should you choose?",
        "blocks": [
          {
            "type": "p",
            "text": "School hours differ between districts. Elementary, middle and high schools in one town may finish at different times. Start with the hour your child is home, not the hour school ends."
          },
          {
            "type": "table",
            "head": [
              "Your child",
              "Try first",
              "Watch for"
            ],
            "rows": [
              [
                "Kindergarten to grade 2",
                "Soon after a snack",
                "Tired children stop listening"
              ],
              [
                "Grades 3 to 5",
                "Before dinner",
                "Sports practice on some days"
              ],
              [
                "Middle and high school",
                "After homework",
                "Late nights before tests"
              ],
              [
                "Homeschooled",
                "Late morning",
                "Errands that move the lesson"
              ],
              [
                "Any age",
                "Saturday or Sunday morning",
                "Weekend school at the same hour"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Homeschool families can place the lesson next to another quiet subject. Our [homeschool guide](/blog/muslim-homeschool-quran-curriculum) has more ideas. State rules on homeschool records differ, so do not count on a Quran lesson to meet them."
          }
        ]
      },
      {
        "id": "usa-what-does-the-first-month-look",
        "heading": "What does the first month look like?",
        "blocks": [
          {
            "type": "p",
            "text": "Every child moves at a different speed. This example shows what to expect, not a promise."
          },
          {
            "type": "table",
            "head": [
              "Week",
              "In the lesson",
              "At home"
            ],
            "rows": [
              [
                "1",
                "The free trial begins. The tutor finds your child's level",
                "Set up the device and keep the book ready"
              ],
              [
                "2",
                "Work on a few letters, sounds or lines",
                "Read them aloud for five minutes a day"
              ],
              [
                "3",
                "Return to what was hard and add a little more",
                "Ask your child to teach you one letter"
              ],
              [
                "4",
                "Read the week 1 page again and compare",
                "Decide if the time and tutor still suit you"
              ]
            ]
          },
          {
            "type": "p",
            "text": "At the end of the month, ask yourself two questions. Does my child come to the lesson without a fight? Can they read something today that was hard in week 1? If both answers are no, talk to us about a new time, a slower pace or another tutor."
          }
        ]
      },
      {
        "id": "usa-how-does-online-compare-with-a",
        "heading": "How does online compare with a local madrasah or weekend school?",
        "blocks": [
          {
            "type": "p",
            "text": "Weekend Islamic schools do something an online lesson cannot. Children meet Muslim friends, pray together and feel part of a community. If you have a good one nearby, keep it."
          },
          {
            "type": "table",
            "head": [
              "",
              "Online one-to-one",
              "Weekend school"
            ],
            "rows": [
              [
                "Best for",
                "Reading and correction",
                "Friends, community and Islamic studies"
              ],
              [
                "Reading time for your child",
                "The full lesson",
                "Shared with the class"
              ],
              [
                "Days",
                "You choose",
                "Usually one or both weekend days"
              ],
              [
                "Driving",
                "None",
                "Each class day"
              ],
              [
                "If you move to another state",
                "Keep the lesson and change the time",
                "Find a new school"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Many families keep weekend school and add one or two short reading lessons during the week. Tell the tutor what the school teaches so that the two do not repeat each other."
          }
        ]
      },
      {
        "id": "usa-what-should-parents-check-before-paying",
        "heading": "What should parents check before paying?",
        "blocks": [
          {
            "type": "p",
            "text": "Use the three free lessons to check these points:"
          },
          {
            "type": "ul",
            "items": [
              "The tutor listens and corrects gently.",
              "Your child understands the explanations in English.",
              "The time is written in your own time zone.",
              "You know the name of the tutor who will teach each week.",
              "You have read the [safeguarding page](/safeguarding)."
            ]
          },
          {
            "type": "p",
            "text": "Our tutors are certified, but not every tutor holds an Ijazah. Ask about your tutor's training if this matters to you. You can also ask for a female tutor."
          },
          {
            "type": "p",
            "text": "Plans are priced in US dollars, so there is no currency change for most US cards. Current fees are on the [pricing page](/pricing). There is a discount for brothers and sisters."
          }
        ]
      },
      {
        "id": "usa-can-adults-learn-too",
        "heading": "Can adults learn too?",
        "blocks": [
          {
            "type": "p",
            "text": "Yes. Adults have their own one-to-one lessons. Some start with the first Arabic letter. Others read already and want help with Tajweed. Early mornings, lunch breaks and late evenings can all work."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "We live far from a mosque. Can my child still learn?",
        "a": "Yes. You need a phone, tablet or laptop, a working microphone and a steady internet connection. The lesson is the same in a small town and a big city."
      },
      {
        "q": "Do we lose our lesson time if we move to another state?",
        "a": "No. Tell us the new city and the date you move. We will agree the time again in your new time zone."
      },
      {
        "q": "Can two children have lessons one after the other?",
        "a": "Yes. Each child has a separate lesson. You can ask for times close together, so one parent can stay nearby for both."
      },
      {
        "q": "What happens during spring break and summer vacation?",
        "a": "You can keep the lessons, move them or change the time. Please give 24 hours' notice to move a lesson. See our [summer guide](/blog/online-summer-quran-camp-for-kids)."
      },
      {
        "q": "Can I sit in the room during the lesson?",
        "a": "Yes. Parents can stay for the whole lesson. We suggest this for young children."
      },
      {
        "q": "Is there a NoorPath school in New York or Texas?",
        "a": "No. NoorPath teaches online only and has no office or classroom in the USA."
      }
    ]
  }
};
