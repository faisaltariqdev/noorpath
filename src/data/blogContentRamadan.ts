// Ramadan guides for children and adults: practical planning only, no rulings.

import { TRIAL_OFFER } from "@/lib/academyFacts";

const S = `.article-body { font-size: 1.05rem; line-height: 1.85; color: #374151; }
  .article-body h2 { font-size: 1.55rem; font-weight: 700; color: var(--charcoal); margin: 44px 0 16px; scroll-margin-top: 90px; }
  .article-body h3 { font-size: 1.15rem; font-weight: 700; color: var(--emerald); margin: 26px 0 10px; }
  .article-body p { margin-bottom: 18px; }
  .article-body ul, .article-body ol { margin: 0 0 18px 22px; }
  .article-body li { margin-bottom: 8px; }
  .article-body a { color: var(--emerald); font-weight: 600; }
  .highlight-box { background: rgba(10,110,79,.06); border-left: 4px solid var(--emerald); border-radius: 8px; padding: 20px 24px; margin: 24px 0; }
  .gold-box { background: rgba(232,184,75,.08); border-left: 4px solid var(--gold); border-radius: 8px; padding: 20px 24px; margin: 24px 0; }
  .np-table { width: 100%; border-collapse: collapse; margin: 24px 0; font-size: .93rem; }
  .np-table th, .np-table td { border: 1px solid var(--border); padding: 12px 14px; text-align: left; vertical-align: top; }
  .article-body .np-table { display: table; width: 100%; }
  .article-body .np-table > tbody { display: table-row-group; min-width: 0; }
  .article-body .np-table th, .article-body .np-table td { word-break: normal; overflow-wrap: normal; }
  .article-body .ramadan-cal { min-width: 560px; table-layout: fixed; }
  .np-table th { background: var(--ivory); color: var(--charcoal); font-weight: 700; }
  .np-table tr:nth-child(even) td { background: rgba(10,110,79,.03); }
  .verse-card { background: rgba(10,110,79,.05); border: 1px solid var(--border); border-radius: 14px; padding: 22px 24px; margin: 24px 0; }
  .verse-card .vnum { display: inline-block; background: var(--emerald); color: #fff; font-weight: 700; font-size: .78rem; padding: 4px 14px; border-radius: 20px; margin-bottom: 10px; letter-spacing: .3px; }
  .arabic { font-family: var(--font-amiri, 'Amiri', serif); direction: rtl; text-align: right; font-size: 1.9rem; line-height: 2.5; color: var(--charcoal); margin: 10px 0; }
  .translit { font-style: italic; color: var(--emerald); font-weight: 600; margin: 8px 0; }
  .trans-en { color: #374151; margin: 8px 0; }
  .article-figure { margin: 28px 0; border-radius: 16px; overflow: hidden; border: 1px solid var(--border); background: #fff; }
  .article-figure img { width: 100%; height: auto; display: block; }
  .article-figure figcaption { padding: 12px 16px; font-size: .85rem; color: var(--muted); line-height: 1.5; }
  .stat-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 24px 0; }
  .stat-pill { text-align: center; background: rgba(10,110,79,.05); border-radius: 12px; padding: 14px 8px; }
  .stat-pill strong { display: block; color: var(--emerald); font-size: 1.15rem; }
  .stat-pill span { font-size: .72rem; color: var(--muted); }
  @media (max-width: 576px) { .np-table { font-size: .82rem; } .np-table th, .np-table td { padding: 8px 9px; } .arabic { font-size: 1.55rem; line-height: 2.3; } .stat-row { grid-template-columns: 1fr 1fr; } }`;

export const ramadanBlogContent: Record<string, { style: string; content: string }> = {
  "ramadan-activities-for-kids": {
    style: S,
    content: `<div class="highlight-box">
            <strong>Quick answer:</strong> Good Ramadan activities for kids are short and easy to repeat. Try a charity jar, a nightly moon drawing, a job at iftar and five minutes of Quran. Choose one main activity a day. Pick by your child's age from the table below.
          </div>

          <p>Ramadan 2027 is expected to begin around 8 February, depending on the moon. For many families that means school days, early evenings and tired children. These ideas use things you already have at home. Most take less than twenty minutes.</p>

          <h2 id="age">Ramadan activities by age</h2>
          <table class="np-table">
            <tr><th>Age</th><th>What works well</th><th>How long</th></tr>
            <tr><td>3 to 5</td><td>Paper moons, setting out dates, saying one short phrase together</td><td>5 to 10 minutes</td></tr>
            <tr><td>6 to 8</td><td>Moon diary, charity jar, a job at iftar, one new Arabic letter</td><td>10 to 15 minutes</td></tr>
            <tr><td>9 to 12</td><td>Cooking one dish, a kindness list, reading a few lines of Quran</td><td>15 to 20 minutes</td></tr>
            <tr><td>Teenagers</td><td>Planning a family iftar, choosing a charity, setting their own Quran goal</td><td>They decide</td></tr>
          </table>

          <h2 id="explain">What is Ramadan? Simple words for kids</h2>
          <p>You can say this to a young child:</p>
          <div class="gold-box">
            <p style="margin-bottom:0;">"Ramadan is a special month for Muslims. Grown-ups who can fast do not eat or drink from dawn until sunset. We pray, read the Quran, help people and eat together in the evening. When the month ends, we celebrate Eid."</p>
          </div>
          <p>Then ask, "What would you like to do to help this month?" Your child's answer can be the first activity.</p>

          <h2 id="activities">10 easy Ramadan activities at home</h2>
          <h3>1. Keep a moon diary</h3>
          <p>Fold paper into 30 boxes. Each evening, draw the shape of the moon. If it is cloudy, draw a cloud. Late in the month the moon rises after bedtime, so use a picture for those nights.</p>
          <h3>2. Fill a charity jar</h3>
          <p>Put a clear jar where everyone can see it. Add a coin after dinner. In the last week, count the money together and let the children help choose where it goes.</p>
          <h3>3. Give each child a job at iftar</h3>
          <p>One child fills the water jug. Another puts out the dates. Keep the same job for a week so nobody has to be reminded.</p>
          <h3>4. Make a paper lantern</h3>
          <p>Fold a sheet of coloured paper in half. Cut lines from the fold, but stop before the edge. Open it, roll it into a tube and tape the sides. Add a paper handle. Do not put a real candle inside.</p>
          <h3>5. Write a kindness list</h3>
          <p>Write ten kind acts on small slips of paper. Put them in a bowl. Your child picks one each morning and tells you about it at iftar.</p>
          <h3>6. Cook one simple dish</h3>
          <p>Fruit salad works for most ages. Young children can wash the fruit. Older children can cut soft fruit while you watch.</p>
          <h3>7. Make a card for a neighbour</h3>
          <p>Draw a moon on the front. Inside, write a short message. This is also a gentle way to tell a neighbour about Ramadan.</p>
          <h3>8. Build a quiet corner</h3>
          <p>Use a cushion, a small lamp and a few books. It gives a tired child somewhere to go before iftar.</p>
          <h3>9. Listen and repeat</h3>
          <p>Play one short surah your child already knows. Listen once, then recite it together. Stop while it is still enjoyable.</p>
          <h3>10. Interview a grandparent</h3>
          <p>Ask, "What did you eat at iftar when you were my age?" and "Who did you sit with?" Record the call or write down the best answer.</p>

          <h2 id="calendar">Ramadan calendar for kids: 30 small tasks</h2>
          <p>Copy this Ramadan calendar onto a large sheet of paper. Tick one box a day. If you miss a day, leave it empty and carry on. If the month has 29 days, choose your favourite task from the last row.</p>
          <div class="table-scroll" style="overflow-x:auto;" role="region" aria-label="Ramadan calendar for kids" tabindex="0">
          <table class="np-table ramadan-cal" style="margin:0;">
            <tr><td><strong>1</strong><br>Make a paper moon for the door</td><td><strong>2</strong><br>Say salam to everyone at home</td><td><strong>3</strong><br>Set the iftar table</td><td><strong>4</strong><br>Draw tonight's moon</td><td><strong>5</strong><br>Read one short line of Quran</td></tr>
            <tr><td><strong>6</strong><br>Call a grandparent</td><td><strong>7</strong><br>Share a toy</td><td><strong>8</strong><br>Fill the water jug</td><td><strong>9</strong><br>Learn one new Arabic letter</td><td><strong>10</strong><br>Tidy the prayer area</td></tr>
            <tr><td><strong>11</strong><br>Make a card for a neighbour</td><td><strong>12</strong><br>Put a coin in the charity jar</td><td><strong>13</strong><br>Help cook one dish</td><td><strong>14</strong><br>Listen to a short surah</td><td><strong>15</strong><br>Say thank you to three people</td></tr>
            <tr><td><strong>16</strong><br>Pick up litter outside</td><td><strong>17</strong><br>Tell a story about someone kind</td><td><strong>18</strong><br>Lay out tomorrow's clothes</td><td><strong>19</strong><br>Recite a surah you know</td><td><strong>20</strong><br>Let someone else go first</td></tr>
            <tr><td><strong>21</strong><br>Bake or decorate dates</td><td><strong>22</strong><br>Choose clothes to give away</td><td><strong>23</strong><br>Write three things you are thankful for</td><td><strong>24</strong><br>Read to a younger child</td><td><strong>25</strong><br>Help wash the dishes</td></tr>
            <tr><td><strong>26</strong><br>Make an Eid card</td><td><strong>27</strong><br>Count the charity jar</td><td><strong>28</strong><br>Make a paper lantern</td><td><strong>29</strong><br>Recite for the family</td><td><strong>30</strong><br>Choose your favourite day and draw it</td></tr>
          </table>
          </div>

          <h2 id="quran">Five minutes of Quran a day</h2>
          <p>A child who is new to Arabic can learn one letter. A child who knows the letters can read one line. A child who reads well can choose half a page. Our free <a href="/noorani-qaida/games">Arabic letter games</a> are useful on busy days.</p>
          <p>Try the same time each day. Straight after school often fails, because children are hungry and tired. After a snack, or just before iftar, can be calmer. For ideas that also work after Ramadan, see our <a href="/blog/quran-practice-routine-at-home-kids">Quran practice routine for kids</a>.</p>

          <h2 id="school">What about school days?</h2>
          <p>Keep weekday activities very small. Save crafts and cooking for the weekend. Tell the teacher that your family is keeping Ramadan, and mention late evenings if your child may be tired.</p>
          <p>If your child wants to try fasting, talk to your local imam about what is right for their age. Speak to your child's doctor first if they take medicine or have a health condition.</p>

          <h2 id="faq">Questions parents ask</h2>
          <details class="faq-acc"><summary>What can kids do in Ramadan if they are not fasting?<span>+</span></summary>
            <p>They can help at iftar, give to charity, make cards, listen to the Quran and look for the moon. Give them a real job so they feel part of the month.</p>
          </details>
          <details class="faq-acc"><summary>How do I explain Ramadan to a 4-year-old?<span>+</span></summary>
            <p>Use one or two sentences. "This month, Mum and Dad eat after sunset. We help people and we say extra prayers." Then let your child ask questions.</p>
          </details>
          <details class="faq-acc"><summary>How many activities should we plan each day?<span>+</span></summary>
            <p>One is enough. A short activity you repeat is easier to keep than a full plan you drop in the first week.</p>
          </details>
          <details class="faq-acc"><summary>What is a good Ramadan craft with no special materials?<span>+</span></summary>
            <p>A paper lantern. You need paper, scissors and tape. A paper moon for the door is even simpler for young children.</p>
          </details>

          <div class="gold-box">
            <strong>Would your child like a teacher for Quran reading?</strong> Lessons are live, one-to-one and online, for children and adults. Tell us which times suit your family during Ramadan. <a href="/free-quran-classes-online">Request ${TRIAL_OFFER}</a>. No card is needed.
          </div>
          <p>Planning your own month too? Read <a href="/blog/how-to-prepare-for-ramadan">how to prepare for Ramadan as an adult</a>.</p>`,
  },
  "how-to-prepare-for-ramadan": {
    style: S,
    content: `<div class="highlight-box">
            <strong>Quick answer:</strong> To prepare for Ramadan, start about four weeks before. Choose one Quran goal and practise a smaller version now. Move your bedtime earlier, plan simple meals and tell work about your hours. If you have a health condition or take medicine, speak to your doctor before you fast.
          </div>

          <p>Ramadan 2027 is expected to begin around 8 February, depending on the moon. Four weeks before that is 11 January. If you are reading this later, start with the week you are in.</p>

          <h2 id="plan">Your 4-week plan for Ramadan 2027</h2>
          <table class="np-table">
            <tr><th>Week of</th><th>Main job</th><th>Do this</th></tr>
            <tr><td>11 Jan</td><td>Choose your goals</td><td>Write one Quran goal, one prayer goal and one goal for helping people. If you need to see a doctor, book it before anything else.</td></tr>
            <tr><td>18 Jan</td><td>Start small</td><td>Read the Quran for ten minutes a day. Use the same time and place.</td></tr>
            <tr><td>25 Jan</td><td>Change your day</td><td>Go to bed a little earlier. Cut down on coffee or tea slowly. Tell your manager if you would like different hours.</td></tr>
            <tr><td>1 Feb</td><td>Get the house ready</td><td>Buy basic food. Freeze a few meals. Check local prayer times and put your planner on the fridge.</td></tr>
          </table>

          <h2 id="goals">Ramadan goals you can keep</h2>
          <p>A good goal says what you will do and when. "Read more Quran" is hard to check. "Read two pages after Fajr" is easy to check.</p>
          <table class="np-table">
            <tr><th>If you…</th><th>Try this Quran goal</th><th>In 30 days</th></tr>
            <tr><td>Do not read Arabic yet</td><td>Learn one letter a day and listen to a short surah</td><td>All 28 letters seen once, with time to review</td></tr>
            <tr><td>Read slowly</td><td>Read 2 pages a day</td><td>60 pages</td></tr>
            <tr><td>Read with ease</td><td>Read 1 page after each of the five prayers</td><td>150 pages</td></tr>
            <tr><td>Want to finish the Quran</td><td>Read about 20 pages a day</td><td>Follow our <a href="/blog/finish-quran-in-ramadan-30-day-plan">30-day Quran plan</a></td></tr>
          </table>
          <p>Choose the row that matches your life now. You can move up a row in the second week.</p>

          <h2 id="routine">A Ramadan daily routine for working adults</h2>
          <table class="np-table">
            <tr><th>Time</th><th>What to do</th></tr>
            <tr><td>Before dawn</td><td>Eat, drink water and pray Fajr. Read for ten minutes before you go back to bed or start work.</td></tr>
            <tr><td>Work morning</td><td>Do the hardest work first, while you have energy.</td></tr>
            <tr><td>Lunch break</td><td>Pray, then rest or take a short walk. Listen to the Quran if reading feels hard.</td></tr>
            <tr><td>Before sunset</td><td>Prepare simple food. Leave the kitchen ten minutes early if you can.</td></tr>
            <tr><td>Evening</td><td>Break your fast, pray and eat calmly. Fill in your planner before you sleep.</td></tr>
          </table>
          <p>If you work nights, keep the order and change the times. Link your reading to a meal or a prayer, not to a clock time.</p>

          <h2 id="planner">A simple Ramadan planner</h2>
          <p>Write these six lines in a notebook. Use a new page each day. It takes two minutes.</p>
          <ol>
            <li>Today's date and the day of Ramadan</li>
            <li>Quran: page or line where I stopped</li>
            <li>One word or letter I found hard</li>
            <li>Who I helped or called</li>
            <li>How I slept</li>
            <li>One thing to change tomorrow</li>
          </ol>
          <p>Line three is useful if you have a teacher. Bring the list to your next lesson and read those words aloud.</p>

          <h2 id="nordic">Ramadan 2027 in Denmark and Finland</h2>
          <p>In the north, this Ramadan falls in short winter days. The sun sets a little later each evening, so the family plan changes during the month.</p>
          <table class="np-table">
            <tr><th>City</th><th>Sunset, 8 February</th><th>Sunset, 9 March</th></tr>
            <tr><td>Copenhagen</td><td>about 5:00 pm</td><td>about 6:00 pm</td></tr>
            <tr><td>Helsinki</td><td>about 4:50 pm</td><td>about 6:05 pm</td></tr>
          </table>
          <p>At the start of the month, sunset comes soon after school. Keep that hour free for the family. A short Quran lesson can fit after the meal, or on Saturday or Sunday morning.</p>
          <p>By March the meal is about an hour later. Look at the lesson time again in the third week, before a child becomes too tired for it.</p>
          <p>These times are only for planning, and come from timeanddate.com for <a href="https://www.timeanddate.com/sun/denmark/copenhagen?month=2&amp;year=2027" rel="noopener">Copenhagen</a> and <a href="https://www.timeanddate.com/sun/finland/helsinki?month=2&amp;year=2027" rel="noopener">Helsinki</a>. Use your local mosque's timetable for prayer and fasting. You can also read how our lessons work in <a href="/locations/online-quran-classes-denmark">Denmark</a> and <a href="/locations/online-quran-classes-finland">Finland</a>.</p>

          <h2 id="food">Food and sleep without stress</h2>
          <ul>
            <li>Choose five simple dinners and repeat them.</li>
            <li>Cook double when you can, and freeze half.</li>
            <li>Put a full water bottle beside your bed for the morning meal.</li>
            <li>Turn off your phone thirty minutes before you want to sleep.</li>
            <li>Keep two evenings a week free of guests.</li>
          </ul>
          <p><strong>Your health comes first.</strong> Speak to your doctor early if you are pregnant, take regular medicine or have a condition such as diabetes. If you have diabetes, do this now. <a href="https://www.hey.nhs.uk/patient-leaflet/diabetes-ramadan-guidance-fasting-holy-month/" rel="noopener">One NHS leaflet</a> asks patients to see their diabetes team six to eight weeks before fasting begins. Diabetes UK also has <a href="https://www.diabetes.org.uk/ramadan" rel="noopener">advice about diabetes and Ramadan</a>. For questions about who must fast, ask your local imam.</p>

          <h2 id="first">Is this your first Ramadan?</h2>
          <p>Keep it small. Find the prayer times for your town. Ask someone at your mosque if you can join one iftar. Learn the short surahs you use in prayer before you set a big reading goal. Our <a href="/blog/new-muslim-guide-to-reading-quran">guide for new Muslims</a> shows where to begin.</p>

          <h2 id="missed">What if you miss a day?</h2>
          <p>Do not double the next day. Go back to your normal amount. If you miss three days in a row, make the goal smaller. A page you read is better than ten pages you only planned.</p>

          <h2 id="faq">Questions about preparing for Ramadan</h2>
          <details class="faq-acc"><summary>When should I start preparing for Ramadan 2027?<span>+</span></summary>
            <p>About four weeks before is comfortable. That is around 11 January 2027. Two weeks is still enough time to choose one goal, plan meals and change your bedtime.</p>
          </details>
          <details class="faq-acc"><summary>What should I do in the last week before Ramadan?<span>+</span></summary>
            <p>Buy basic food, check prayer times, write your goals on one page and sleep earlier. Leave big cleaning jobs for another time.</p>
          </details>
          <details class="faq-acc"><summary>How much Quran should I read each day in Ramadan?<span>+</span></summary>
            <p>Choose an amount you can keep on your busiest day. Two pages a day is 60 pages in 30 days. To finish a 604-page copy in 30 days, read about 20 pages a day.</p>
          </details>
          <details class="faq-acc"><summary>Can I learn to read the Quran during Ramadan?<span>+</span></summary>
            <p>You can start. Many adults begin with the Arabic letters. One month is a good time to build a daily habit, but learning to read usually takes longer.</p>
          </details>

          <div class="gold-box">
            <strong>Would you like help with your reading?</strong> Our teachers listen to you one-to-one, live and online. Tell us which times suit you before or during Ramadan. <a href="/free-quran-classes-online">Request ${TRIAL_OFFER}</a>. No card is needed.
          </div>
          <p>Have children at home? See our <a href="/blog/ramadan-activities-for-kids">Ramadan activities for kids</a>.</p>`,
  },
};
