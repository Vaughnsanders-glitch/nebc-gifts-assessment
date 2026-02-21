import React, { useState, useMemo, useEffect } from 'react';

// ============================================================
// CONFIGURATION - REPLACE WITH YOUR GOOGLE APPS SCRIPT URL
// ============================================================
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbypqp1SbBDI2CTwjoPDv-nU81SN2M9MOoMEHT4DjicWJGrbnoGJ00P5i_K1bSkE1a9F_Q/exec';

// ============================================================
// DESIGN TOKENS
// ============================================================
const COLORS = {
  burgundy: '#5A1529',
  burgundyDark: '#3D0E1B',
  burgundyLight: '#7B1E3C',
  gold: '#D4A624',
  goldLight: '#E8C84A',
  goldPale: '#FDF6E3',
  cream: '#FFFDF7',
  white: '#FFFFFF',
  black: '#1A1A1A',
  gray: '#666666',
  grayLight: '#E5E5E5',
  success: '#2D8A4E',
  error: '#DC2626',
};

// ============================================================
// GIFT DEFINITIONS
// ============================================================
const gifts = {
  teaching: {
    name: "Teaching",
    description: "You have a God-given ability to explain truth in ways that produce understanding and transformation. You invest time in preparation, find clarity in complexity, and experience deep satisfaction when others grasp what was once confusing. Your teaching bears fruit: people grow, apply truth, and are equipped for life.",
    scripture: "Romans 12:7; 1 Corinthians 12:28; Ephesians 4:11",
    ministry: "Bible study leader, Sunday School teacher, discipleship mentor, curriculum developer, new believer instructor"
  },
  service: {
    name: "Service/Helps",
    description: "You are energized by meeting practical needs and freeing others to fulfill their callings. You notice what needs to be done before anyone asks, and you find deep fulfillment in behind-the-scenes work that makes everything else possible. Your service is consistent, not occasional.",
    scripture: "Romans 12:7; 1 Corinthians 12:28; 1 Peter 4:11",
    ministry: "Setup/teardown team, administrative support, hospitality preparation, transportation ministry, facility maintenance"
  },
  encouragement: {
    name: "Encouragement",
    description: "You have a gift for coming alongside others to comfort, affirm, and help them see their potential. You notice when people are discouraged even when they hide it, and your words have power to lift people and help them take steps they were afraid to take.",
    scripture: "Romans 12:8; Acts 4:36; Hebrews 10:24-25",
    ministry: "Care ministry, counseling support, prayer team, visitor follow-up, new member connection, mentoring"
  },
  giving: {
    name: "Giving",
    description: "You experience genuine joy in sharing your resources generously to advance God's kingdom. You give strategically, sacrificially, and often quietly. You see money as a tool for mission, not security, and you trust God to provide even when giving costs you.",
    scripture: "Romans 12:8; 2 Corinthians 8:1-7; 2 Corinthians 9:6-8",
    ministry: "Mission support, benevolence ministry, building fund, scholarship provision, ministry sponsorship"
  },
  leadership: {
    name: "Leadership",
    description: "You have the ability to cast vision, set direction, and mobilize people toward a common goal. Others naturally look to you for guidance, and you take responsibility for outcomes, not just your personal contribution. You rally people around what's possible.",
    scripture: "Romans 12:8; Hebrews 13:17; 1 Timothy 5:17",
    ministry: "Ministry team leader, small group leader, board/committee chair, project lead, vision team"
  },
  mercy: {
    name: "Mercy",
    description: "You are drawn to those who are hurting, marginalized, or overlooked, and you offer compassion without judgment. Your gift is presence, not problem-solving. People in pain seek you out because they feel safe and understood with you.",
    scripture: "Romans 12:8; Matthew 5:7; Luke 10:33-37",
    ministry: "Hospital/nursing home visitation, grief support, prison ministry, homeless outreach, addiction recovery support"
  },
  wisdom: {
    name: "Wisdom",
    description: "You have the ability to apply insight to practical situations in ways that bring clarity and direction. People seek your counsel because you help them see the path forward when they are stuck. Your wisdom accounts for context, timing, and people.",
    scripture: "1 Corinthians 12:8; James 1:5; James 3:17",
    ministry: "Counseling ministry, leadership advisor, conflict mediation, mentoring, decision-making teams"
  },
  faith: {
    name: "Faith",
    description: "You trust God with unusual confidence, even when circumstances seem impossible. Your faith is not naive optimism but rooted conviction that moves you to action before all details are clear. Your belief inspires others and has been proven through trials.",
    scripture: "1 Corinthians 12:9; Hebrews 11:1; Matthew 17:20",
    ministry: "Prayer ministry, vision team, church planting support, missionary care, capital campaign leadership"
  },
  discernment: {
    name: "Discernment",
    description: "You have a heightened ability to distinguish truth from error and to sense dynamics beneath the surface. You recognize deception, manipulation, or unhealthy patterns even when they are subtle and others miss them. Your discernment proves accurate over time.",
    scripture: "1 Corinthians 12:10; 1 John 4:1; Acts 5:3-4",
    ministry: "Leadership protection, teaching evaluation, prayer team, counseling support, membership interviews"
  },
  hospitality: {
    name: "Hospitality",
    description: "You create welcoming environments where people feel seen, valued, and at home. Your hospitality extends beyond friends to strangers and newcomers. You notice the person standing alone and move toward them. People consistently feel like family around you.",
    scripture: "1 Peter 4:9-10; Romans 12:13; Hebrews 13:2",
    ministry: "Greeter/usher ministry, welcome team, newcomer connection, small group hosting, meal ministry"
  },
  evangelism: {
    name: "Evangelism",
    description: "You are passionate about sharing the good news and have a natural ability to communicate faith to those who don't yet know Jesus. You build relationships intentionally, find it natural to talk about faith in everyday life, and have seen people move closer to God through your influence.",
    scripture: "Ephesians 4:11; Acts 8:26-40; 2 Timothy 4:5",
    ministry: "Outreach team, visitor follow-up, community events, evangelism training, seeker-focused ministry"
  },
  shepherding: {
    name: "Shepherding",
    description: "You have a heart to nurture, protect, and guide others over the long term. You take personal responsibility for people's well-being and feel genuine grief when someone you're investing in drifts or struggles. Your care is sustained over seasons, not just moments.",
    scripture: "Ephesians 4:11; 1 Peter 5:2-4; John 10:11-14",
    ministry: "Small group leader, discipleship mentor, care team leader, deacon ministry, new believer follow-up"
  },
  administration: {
    name: "Administration",
    description: "You have the ability to organize resources, systems, and people to accomplish goals efficiently. You bring order out of chaos, notice inefficiencies others overlook, and find satisfaction in creating structures that help everything run smoothly.",
    scripture: "1 Corinthians 12:28; Exodus 18:13-26; Nehemiah 3",
    ministry: "Operations team, event coordination, ministry scheduling, database management, finance team, project management"
  },
  exhortation: {
    name: "Exhortation",
    description: "You challenge others to action and call them to live out their faith with urgency and obedience. You are not content with comfort or complacency and push people toward growth even when it is uncomfortable. Your challenges are grounded in love, and people are moved to act.",
    scripture: "Romans 12:8; Hebrews 3:13; 2 Timothy 4:2",
    ministry: "Accountability partner, discipleship mentor, preaching support, recovery ministry, leadership development"
  }
};

// ============================================================
// QUESTIONS (80 total)
// ============================================================
const mainQuestions = [
  // TEACHING (1-5)
  { id: 1, text: "In the past few months, I have spent time preparing to explain an idea, concept, or skill to others (at work, home, church, or in my community).", gift: "teaching", type: "B", noOpp: false },
  { id: 2, text: "People I have taught or explained things to have told me they finally understood something that previously confused them.", gift: "teaching", type: "O", noOpp: true },
  { id: 3, text: "Others have said I have a way of making complicated things simple and easy to understand.", gift: "teaching", type: "E", noOpp: false },
  { id: 4, text: "When I share information, my main goal is that people truly understand it, not just that they feel motivated.", gift: "teaching", type: "D", noOpp: false },
  { id: 5, text: "I naturally want to research and dig deeper into a topic before I explain it to someone else.", gift: "teaching", type: "I", noOpp: false },

  // SERVICE (6-10)
  { id: 6, text: "In the past few months, I have completed practical tasks to help others without being asked (at work, home, church, or in my community).", gift: "service", type: "B", noOpp: false },
  { id: 7, text: "Someone has told me that my help freed them up to focus on what they needed to do.", gift: "service", type: "O", noOpp: true },
  { id: 8, text: "People have said I notice what needs to be done before anyone else realizes it.", gift: "service", type: "E", noOpp: false },
  { id: 9, text: "I would rather support someone else's project and help them succeed than lead my own project.", gift: "service", type: "D", noOpp: false },
  { id: 10, text: "I feel more satisfied getting things done behind the scenes than receiving public recognition.", gift: "service", type: "I", noOpp: false },

  // ENCOURAGEMENT (11-15)
  { id: 11, text: "In the past few months, I have reached out to someone specifically to lift them up or remind them of their value and potential.", gift: "encouragement", type: "B", noOpp: false },
  { id: 12, text: "Someone has told me that my words helped them believe in themselves or take a step they were afraid to take.", gift: "encouragement", type: "O", noOpp: true },
  { id: 13, text: "Others have described me as someone who consistently sees the best in people and points it out.", gift: "encouragement", type: "E", noOpp: false },
  { id: 14, text: "When someone is struggling, my first response is to comfort and affirm them rather than push them to change.", gift: "encouragement", type: "D", noOpp: false },
  { id: 15, text: "I naturally notice when someone is down or discouraged, even when they try to hide it.", gift: "encouragement", type: "I", noOpp: false },

  // GIVING (16-20)
  { id: 16, text: "In the past year, I have given money, resources, or time in a way that cost me something significant, not just what was convenient.", gift: "giving", type: "B", noOpp: true },
  { id: 17, text: "Someone or an organization I have supported has told me my contribution made a specific difference.", gift: "giving", type: "O", noOpp: true },
  { id: 18, text: "Others have noticed that I am generous even when my own resources are limited.", gift: "giving", type: "E", noOpp: false },
  { id: 19, text: "I think carefully about where my giving will make the biggest difference rather than giving on impulse.", gift: "giving", type: "D", noOpp: false },
  { id: 20, text: "I feel genuine joy when I give, especially when no one knows it was me.", gift: "giving", type: "I", noOpp: false },

  // LEADERSHIP (21-25)
  { id: 21, text: "In the past year, I have started a project, set a direction, or cast a vision that others followed (at work, home, church, or in my community).", gift: "leadership", type: "B", noOpp: true },
  { id: 22, text: "A group I guided accomplished something that would not have happened without clear direction.", gift: "leadership", type: "O", noOpp: true },
  { id: 23, text: "Others have told me they naturally look to me for direction when things are unclear.", gift: "leadership", type: "E", noOpp: false },
  { id: 24, text: "I am more energized by rallying people around a vision than by organizing the details to make it happen.", gift: "leadership", type: "D", noOpp: false },
  { id: 25, text: "When I am part of a group without clear direction, I feel a pull to step up and lead.", gift: "leadership", type: "I", noOpp: false },

  // MERCY (26-30)
  { id: 26, text: "In the past few months, I have spent extended time with someone who was hurting, simply being present with them without trying to fix anything.", gift: "mercy", type: "B", noOpp: true },
  { id: 27, text: "Someone has told me that just being with them during a hard time brought them comfort.", gift: "mercy", type: "O", noOpp: true },
  { id: 28, text: "People who are going through pain often come to me, even if we are not close.", gift: "mercy", type: "E", noOpp: false },
  { id: 29, text: "When I see someone hurting, my first instinct is to sit with them emotionally rather than solve their practical problems.", gift: "mercy", type: "D", noOpp: false },
  { id: 30, text: "I am naturally drawn to people who are struggling, overlooked, or on the margins.", gift: "mercy", type: "I", noOpp: false },

  // WISDOM (31-35)
  { id: 31, text: "In the past year, people have asked for my advice on difficult decisions, and they followed through on what we discussed.", gift: "wisdom", type: "B", noOpp: true },
  { id: 32, text: "Someone has told me that my advice helped them avoid a serious mistake or find their way through a confusing situation.", gift: "wisdom", type: "O", noOpp: true },
  { id: 33, text: "Others have described me as someone who sees situations clearly and helps them know what to do.", gift: "wisdom", type: "E", noOpp: false },
  { id: 34, text: "I am more drawn to helping someone apply truth to their specific situation than to explaining truth in general.", gift: "wisdom", type: "D", noOpp: false },
  { id: 35, text: "When I give advice, I naturally consider the specific people, timing, and circumstances involved, not just the right principle.", gift: "wisdom", type: "I", noOpp: false },

  // FAITH (36-40)
  { id: 36, text: "In the past year, I have taken a significant step forward before all the details or resources were in place, trusting that things would work out.", gift: "faith", type: "B", noOpp: true },
  { id: 37, text: "I have experienced a situation where I trusted God and He came through in a way I could not have made happen on my own.", gift: "faith", type: "O", noOpp: true },
  { id: 38, text: "Others have told me that my confidence in God encouraged them to trust Him more.", gift: "faith", type: "E", noOpp: false },
  { id: 39, text: "I often feel more certain about what God will do than the circumstances seem to justify.", gift: "faith", type: "D", noOpp: false },
  { id: 40, text: "When facing an uncertain situation, my instinct is to expect things to work out rather than to plan for the worst.", gift: "faith", type: "I", noOpp: false },

  // DISCERNMENT (41-45)
  { id: 41, text: "In the past year, I have had a strong sense that something or someone was not right, and it was later confirmed.", gift: "discernment", type: "B", noOpp: true },
  { id: 42, text: "My gut feeling about a person, decision, or situation has proven accurate over time.", gift: "discernment", type: "O", noOpp: true },
  { id: 43, text: "Others have told me they trust my read on whether something or someone is trustworthy or off.", gift: "discernment", type: "E", noOpp: false },
  { id: 44, text: "I often sense that something is wrong before I can logically explain why.", gift: "discernment", type: "D", noOpp: false },
  { id: 45, text: "I am naturally sensitive to dishonesty, manipulation, or things that seem good on the surface but are not.", gift: "discernment", type: "I", noOpp: false },

  // HOSPITALITY (46-50)
  { id: 46, text: "In the past few months, I have welcomed someone into my home, my space, or my circle who was outside my usual group of friends.", gift: "hospitality", type: "B", noOpp: true },
  { id: 47, text: "Guests or newcomers have told me they felt unusually welcome, comfortable, or at home around me.", gift: "hospitality", type: "O", noOpp: true },
  { id: 48, text: "Others have described me as someone who makes people feel like they belong, even if they just met me.", gift: "hospitality", type: "E", noOpp: false },
  { id: 49, text: "I am energized by welcoming strangers and new people, not just by spending time with those I already know.", gift: "hospitality", type: "D", noOpp: false },
  { id: 50, text: "I naturally pay attention to details that help someone feel genuinely seen and cared for.", gift: "hospitality", type: "I", noOpp: false },

  // EVANGELISM (51-55)
  { id: 51, text: "In the past year, I have had conversations with people who don't follow Jesus where I shared something about my faith or invited them to explore it.", gift: "evangelism", type: "B", noOpp: true },
  { id: 52, text: "Someone has told me that a conversation with me made them more open to faith or moved them closer to knowing God.", gift: "evangelism", type: "O", noOpp: true },
  { id: 53, text: "Others have described me as someone who naturally connects with people who are far from God.", gift: "evangelism", type: "E", noOpp: false },
  { id: 54, text: "I find it easier to talk about faith with people who don't believe than to have spiritual conversations with people who already do.", gift: "evangelism", type: "D", noOpp: false },
  { id: 55, text: "I naturally build friendships with people who don't share my beliefs, not just with those who do.", gift: "evangelism", type: "I", noOpp: false },

  // SHEPHERDING (56-60)
  { id: 56, text: "I am currently walking with specific people over time to help them grow, not just checking in occasionally.", gift: "shepherding", type: "B", noOpp: true },
  { id: 57, text: "Someone I have invested in over time has told me I played a significant role in their growth as a person or in their faith.", gift: "shepherding", type: "O", noOpp: true },
  { id: 58, text: "Others have described me as someone who takes personal responsibility for people's well-being.", gift: "shepherding", type: "E", noOpp: false },
  { id: 59, text: "I feel called to journey with people through multiple seasons of life, not just help them in a single moment.", gift: "shepherding", type: "D", noOpp: false },
  { id: 60, text: "I feel real sadness when someone I care about drifts away or makes choices that hurt them.", gift: "shepherding", type: "I", noOpp: false },

  // ADMINISTRATION (61-65)
  { id: 61, text: "In the past year, I have created systems, schedules, or processes that helped a group, team, or household run more smoothly.", gift: "administration", type: "B", noOpp: true },
  { id: 62, text: "A project, event, or team functioned better because of the organization and planning I brought to it.", gift: "administration", type: "O", noOpp: true },
  { id: 63, text: "Others have asked me to bring order to messy situations or unclear processes.", gift: "administration", type: "E", noOpp: false },
  { id: 64, text: "I am more energized by organizing details and executing plans than by casting vision and inspiring people.", gift: "administration", type: "D", noOpp: false },
  { id: 65, text: "I naturally notice inefficiencies, gaps, and disorganization that others overlook or tolerate.", gift: "administration", type: "I", noOpp: false },

  // EXHORTATION (66-70)
  { id: 66, text: "In the past few months, I have directly challenged someone to take a specific step of growth or action.", gift: "exhortation", type: "B", noOpp: false },
  { id: 67, text: "Someone has told me that my challenge pushed them past their comfort zone into real change.", gift: "exhortation", type: "O", noOpp: true },
  { id: 68, text: "Others have described me as someone who pushes people toward action and accountability.", gift: "exhortation", type: "E", noOpp: false },
  { id: 69, text: "When someone is stuck, my first instinct is to challenge them to move rather than simply comfort them.", gift: "exhortation", type: "D", noOpp: false },
  { id: 70, text: "I care more about helping people grow than about whether they like me in the moment.", gift: "exhortation", type: "I", noOpp: false },
];

const reverseQuestions = [
  { id: 71, text: "I find it draining to organize details, schedules, and plans.", gift: "administration", type: "R", reverse: true },
  { id: 72, text: "I prefer to wait until all the facts are clear before making a decision or taking action.", gift: "faith", type: "R", reverse: true },
  { id: 73, text: "I often feel uncomfortable approaching people I don't know, especially in group settings.", gift: "hospitality", type: "R", reverse: true },
  { id: 74, text: "When someone is hurting, I often feel awkward and unsure what to say or do.", gift: "mercy", type: "R", reverse: true },
  { id: 75, text: "I tend to avoid conversations about faith with people who might disagree or push back.", gift: "evangelism", type: "R", reverse: true },
];

const scenarioQuestions = [
  {
    id: 76,
    text: "A friend tells you they are going through a really hard season. Your first instinct is to:",
    options: [
      { label: "Listen and just be with them in their pain without trying to fix anything", gift: "mercy" },
      { label: "Offer to help with something practical to lighten their load", gift: "service" },
      { label: "Share perspective or advice that might help them see their situation differently", gift: "wisdom" },
      { label: "Challenge them to take a specific step forward", gift: "exhortation" }
    ]
  },
  {
    id: 77,
    text: "A new project or initiative needs people to get involved. You are most drawn to:",
    options: [
      { label: "Casting the vision and recruiting others to join", gift: "leadership" },
      { label: "Creating the plan, schedule, and structure to make it work", gift: "administration" },
      { label: "Giving money or resources to fund the work", gift: "giving" },
      { label: "Rolling up your sleeves and doing the hands-on work", gift: "service" }
    ]
  },
  {
    id: 78,
    text: "You notice someone standing alone who looks out of place. Your instinct is to:",
    options: [
      { label: "Walk over and make them feel welcome and at ease", gift: "hospitality" },
      { label: "Start a conversation to learn about their life and beliefs", gift: "evangelism" },
      { label: "Encourage them and help them feel valued", gift: "encouragement" },
      { label: "Find out if they have any needs and connect them with help", gift: "service" }
    ]
  },
  {
    id: 79,
    text: "You hear about a decision being made that doesn't sit right with you. Your response is to:",
    options: [
      { label: "Wait and watch to see if your sense proves accurate before saying anything", gift: "discernment" },
      { label: "Trust that it will work out, even if you can't see how", gift: "faith" },
      { label: "Talk to someone involved to share your perspective and offer input", gift: "wisdom" },
      { label: "Speak up directly and challenge the decision", gift: "exhortation" }
    ]
  },
  {
    id: 80,
    text: "Someone newer to faith asks you to help them grow. Your approach would be to:",
    options: [
      { label: "Commit to meeting with them regularly over an extended period of time", gift: "shepherding" },
      { label: "Teach them foundational truths from the Bible", gift: "teaching" },
      { label: "Encourage them and help them see their potential in God", gift: "encouragement" },
      { label: "Give them clear next steps and hold them accountable", gift: "exhortation" }
    ]
  }
];

// ============================================================
// SUBMIT TO GOOGLE SHEETS
// ============================================================
async function submitToGoogleSheets(data) {
  if (GOOGLE_SCRIPT_URL === 'YOUR_GOOGLE_SCRIPT_URL_HERE') {
    console.log('Google Sheets not configured. Data:', data);
    return { success: true, message: 'Demo mode - data not saved' };
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return { success: true };
  } catch (error) {
    console.error('Error submitting to Google Sheets:', error);
    return { success: false, error: error.message };
  }
}

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function App() {
  const [stage, setStage] = useState('welcome');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [showEmailSent, setShowEmailSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // Combine and shuffle questions
  const allQuestions = useMemo(() => {
    const combined = [...mainQuestions, ...reverseQuestions];
    return combined.sort(() => Math.random() - 0.5);
  }, []);

  const totalQuestions = allQuestions.length + scenarioQuestions.length;

  // Load saved progress
  useEffect(() => {
    try {
      const saved = window.localStorage?.getItem('nebc_gifts_progress');
      if (saved) {
        const data = JSON.parse(saved);
        if (data.answers && Object.keys(data.answers).length > 0) {
          setAnswers(data.answers);
          setName(data.name || '');
          setEmail(data.email || '');
          setCurrentIndex(data.currentIndex || 0);
          if (data.stage === 'questions' || data.stage === 'scenarios') {
            setStage('resume');
          }
        }
      }
    } catch (e) {
      console.log('LocalStorage not available');
    }
  }, []);

  // Save progress
  useEffect(() => {
    if (stage === 'questions' || stage === 'scenarios') {
      try {
        window.localStorage?.setItem('nebc_gifts_progress', JSON.stringify({
          answers,
          name,
          email,
          currentIndex,
          stage
        }));
      } catch (e) {
        console.log('Could not save progress');
      }
    }
  }, [answers, name, email, currentIndex, stage]);

  // Clear saved progress
  const clearProgress = () => {
    try {
      window.localStorage?.removeItem('nebc_gifts_progress');
    } catch (e) {}
  };

  const handleMainAnswer = (value) => {
    const question = allQuestions[currentIndex];
    const newAnswers = { ...answers, [question.id]: { value, noOpp: value === 'no-opp' } };
    setAnswers(newAnswers);

    if (currentIndex < allQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
      setStage('scenarios');
    }
  };

  const handleScenarioAnswer = (giftKey) => {
    const scenario = scenarioQuestions[currentIndex];
    const newAnswers = { ...answers, [`scenario_${scenario.id}`]: giftKey };
    setAnswers(newAnswers);

    if (currentIndex < scenarioQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      calculateResults(newAnswers);
    }
  };

  const calculateResults = async (finalAnswers) => {
    const scores = {};
    const noOppCounts = {};
    
    Object.keys(gifts).forEach(g => {
      scores[g] = 0;
      noOppCounts[g] = 0;
    });

    // Score main questions
    allQuestions.forEach(q => {
      const answer = finalAnswers[q.id];
      if (answer) {
        if (answer.noOpp) {
          noOppCounts[q.gift]++;
        } else {
          let value = answer.value;
          if (q.reverse) {
            value = 6 - value;
          }
          scores[q.gift] += value;
        }
      }
    });

    // Add scenario points
    scenarioQuestions.forEach(s => {
      const chosen = finalAnswers[`scenario_${s.id}`];
      if (chosen) {
        scores[chosen] += 3;
      }
    });

    // Calculate results with insufficient data flags
    const resultsList = Object.entries(scores).map(([key, score]) => {
      const questionsAnswered = 5 - noOppCounts[key];
      const maxPossible = (questionsAnswered * 5) + 6;
      const percentage = maxPossible > 0 ? Math.min(100, Math.round((score / maxPossible) * 100)) : 0;
      const insufficientData = noOppCounts[key] >= 3;
      
      return {
        key,
        score,
        percentage,
        insufficientData,
        questionsAnswered
      };
    }).sort((a, b) => b.percentage - a.percentage);

    const top5 = resultsList.slice(0, 5);
    setResults(top5);

    // Submit to Google Sheets
    setSubmitting(true);
    setSubmitError(null);
    
    const submissionData = {
      timestamp: new Date().toISOString(),
      name: name,
      email: email,
      gift1_name: gifts[top5[0].key].name,
      gift1_score: top5[0].percentage,
      gift1_limited: top5[0].insufficientData,
      gift2_name: gifts[top5[1].key].name,
      gift2_score: top5[1].percentage,
      gift2_limited: top5[1].insufficientData,
      gift3_name: gifts[top5[2].key].name,
      gift3_score: top5[2].percentage,
      gift3_limited: top5[2].insufficientData,
      gift4_name: gifts[top5[3].key].name,
      gift4_score: top5[3].percentage,
      gift4_limited: top5[3].insufficientData,
      gift5_name: gifts[top5[4].key].name,
      gift5_score: top5[4].percentage,
      gift5_limited: top5[4].insufficientData,
    };

    const result = await submitToGoogleSheets(submissionData);
    setSubmitting(false);
    
    if (!result.success) {
      setSubmitError('Results saved locally but could not sync to church database.');
    }

    setStage('results');
    clearProgress();
  };

  const getProgress = () => {
    if (stage === 'questions') {
      return ((currentIndex + 1) / totalQuestions) * 100;
    } else if (stage === 'scenarios') {
      return ((allQuestions.length + currentIndex + 1) / totalQuestions) * 100;
    }
    return 0;
  };

  const getQuestionNumber = () => {
    if (stage === 'questions') {
      return currentIndex + 1;
    } else if (stage === 'scenarios') {
      return allQuestions.length + currentIndex + 1;
    }
    return 0;
  };

  const handleEmailResults = () => {
    const subject = encodeURIComponent('My Spiritual Gifts Assessment Results - New Emmanuel');
    const body = encodeURIComponent(
      `My Spiritual Gifts Assessment Results\n` +
      `New Emmanuel Baptist Church\n\n` +
      `Name: ${name}\n\n` +
      `MY TOP 5 GIFTS:\n\n` +
      results.map((r, i) => {
        const gift = gifts[r.key];
        return `${i + 1}. ${gift.name} (${r.percentage}%)${r.insufficientData ? ' - Limited Data' : ''}\n` +
               `   ${gift.description.substring(0, 100)}...\n`;
      }).join('\n') +
      `\n\nBelong. Grow. Flourish.`
    );
    window.open(`mailto:${email}?subject=${subject}&body=${body}`);
    setShowEmailSent(true);
    setTimeout(() => setShowEmailSent(false), 3000);
  };

  const handleShare = async () => {
    const topGift = gifts[results[0].key];
    const text = `I just discovered my spiritual gifts! My #1 gift is ${topGift.name}. Take the assessment at New Emmanuel Baptist Church. #BelongGrowFlourish`;
    
    if (navigator.share) {
      try {
        await navigator.share({ title: 'My Spiritual Gifts', text });
      } catch (e) {}
    } else {
      try {
        await navigator.clipboard.writeText(text);
        alert('Results copied to clipboard!');
      } catch (e) {
        alert(text);
      }
    }
  };

  const startOver = () => {
    setStage('welcome');
    setCurrentIndex(0);
    setAnswers({});
    setResults(null);
    setName('');
    setEmail('');
    setSubmitError(null);
    clearProgress();
  };

  // ============================================================
  // STYLES
  // ============================================================
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: COLORS.cream,
    },
    headerGradient: {
      background: `linear-gradient(135deg, ${COLORS.burgundy} 0%, ${COLORS.burgundyDark} 100%)`,
      padding: '40px 20px',
      textAlign: 'center',
      color: COLORS.white,
      position: 'relative',
      overflow: 'hidden',
    },
    headerPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      opacity: 0.1,
      background: `repeating-linear-gradient(45deg, transparent, transparent 10px, ${COLORS.gold} 10px, ${COLORS.gold} 11px)`,
    },
    logo: {
      fontSize: '32px',
      fontWeight: '800',
      letterSpacing: '3px',
      marginBottom: '4px',
      position: 'relative',
      textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
    },
    tagline: {
      fontSize: '14px',
      fontStyle: 'italic',
      opacity: 0.9,
      marginBottom: '12px',
    },
    divider: {
      color: COLORS.gold,
      fontSize: '16px',
      letterSpacing: '4px',
    },
    motto: {
      color: COLORS.gold,
      fontSize: '20px',
      fontWeight: '700',
      fontStyle: 'italic',
      marginTop: '12px',
      textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
    },
    content: {
      padding: '24px 20px 40px',
      maxWidth: '540px',
      margin: '0 auto',
    },
    title: {
      fontSize: '28px',
      fontWeight: '700',
      color: COLORS.burgundy,
      textAlign: 'center',
      marginBottom: '12px',
    },
    subtitle: {
      fontSize: '15px',
      color: COLORS.gray,
      textAlign: 'center',
      marginBottom: '24px',
      lineHeight: '1.6',
    },
    card: {
      backgroundColor: COLORS.white,
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 4px 20px rgba(90, 21, 41, 0.1)',
      marginBottom: '20px',
      border: `1px solid ${COLORS.grayLight}`,
    },
    input: {
      width: '100%',
      padding: '16px',
      fontSize: '16px',
      border: `2px solid ${COLORS.grayLight}`,
      borderRadius: '10px',
      boxSizing: 'border-box',
      marginBottom: '16px',
      outline: 'none',
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '600',
      color: COLORS.burgundy,
      marginBottom: '6px',
    },
    goldBtn: {
      width: '100%',
      padding: '18px',
      fontSize: '18px',
      fontWeight: '700',
      backgroundColor: COLORS.gold,
      color: COLORS.burgundyDark,
      border: 'none',
      borderRadius: '12px',
      cursor: 'pointer',
      boxShadow: '0 4px 12px rgba(212, 166, 36, 0.4)',
    },
    secondaryBtn: {
      width: '100%',
      padding: '14px',
      fontSize: '16px',
      fontWeight: '600',
      backgroundColor: COLORS.white,
      color: COLORS.burgundy,
      border: `2px solid ${COLORS.burgundy}`,
      borderRadius: '10px',
      cursor: 'pointer',
      marginTop: '12px',
    },
    progressContainer: {
      backgroundColor: COLORS.burgundyDark,
      padding: '12px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    progressBar: {
      flex: 1,
      height: '8px',
      backgroundColor: 'rgba(255,255,255,0.2)',
      borderRadius: '4px',
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      backgroundColor: COLORS.gold,
      borderRadius: '4px',
      transition: 'width 0.3s ease',
    },
    progressText: {
      color: COLORS.gold,
      fontSize: '13px',
      fontWeight: '600',
      whiteSpace: 'nowrap',
    },
    questionText: {
      fontSize: '20px',
      lineHeight: '1.6',
      color: COLORS.black,
      textAlign: 'center',
      marginBottom: '32px',
      fontWeight: '500',
    },
    responseBtn: {
      padding: '16px 20px',
      fontSize: '15px',
      fontWeight: '600',
      border: 'none',
      borderRadius: '10px',
      cursor: 'pointer',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      transition: 'transform 0.2s, box-shadow 0.2s',
    },
    scenarioOption: {
      width: '100%',
      padding: '18px 20px',
      fontSize: '15px',
      textAlign: 'left',
      backgroundColor: COLORS.white,
      color: COLORS.black,
      border: `2px solid ${COLORS.grayLight}`,
      borderRadius: '12px',
      cursor: 'pointer',
      marginBottom: '12px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: '14px',
      lineHeight: '1.5',
      transition: 'border-color 0.2s, background-color 0.2s',
    },
    optionLetter: {
      minWidth: '32px',
      height: '32px',
      backgroundColor: COLORS.burgundy,
      color: COLORS.white,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '14px',
      fontWeight: '700',
    },
    primaryGiftCard: {
      backgroundColor: COLORS.burgundy,
      borderRadius: '20px',
      padding: '32px 24px',
      marginBottom: '24px',
      color: COLORS.white,
      textAlign: 'center',
      boxShadow: '0 8px 32px rgba(90, 21, 41, 0.3)',
      position: 'relative',
      overflow: 'hidden',
    },
    resultCard: {
      backgroundColor: COLORS.white,
      borderRadius: '16px',
      padding: '20px',
      marginBottom: '16px',
      boxShadow: '0 4px 20px rgba(90, 21, 41, 0.1)',
      border: `1px solid ${COLORS.grayLight}`,
    },
    badge: {
      backgroundColor: COLORS.gold,
      color: COLORS.burgundyDark,
      padding: '6px 16px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '700',
      display: 'inline-block',
      marginBottom: '12px',
      textTransform: 'uppercase',
      letterSpacing: '1px',
    },
    insufficientBadge: {
      backgroundColor: '#FEF3C7',
      color: '#92400E',
      padding: '4px 10px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: '600',
      display: 'inline-block',
      marginLeft: '8px',
    },
  };

  // ============================================================
  // WELCOME SCREEN
  // ============================================================
  if (stage === 'welcome') {
    return (
      <div style={styles.container}>
        <div style={styles.headerGradient}>
          <div style={styles.headerPattern} />
          <h1 style={styles.logo}>NEW EMMANUEL</h1>
          <p style={styles.tagline}>a baptist fellowship</p>
          <div style={styles.divider}>━━━ ✦ ━━━</div>
          <p style={styles.motto}>Belong. Grow. Flourish.</p>
        </div>

        <div style={styles.content}>
          <h2 style={styles.title}>Spiritual Gifts Assessment</h2>
          <p style={styles.subtitle}>Discover how God has uniquely wired you to serve and make a difference.</p>

          <div style={styles.card}>
            {[
              { icon: '📋', title: '80 Questions', sub: '75 statements + 5 scenarios' },
              { icon: '⏱️', title: '15-20 Minutes', sub: 'Progress saved automatically' },
              { icon: '🎯', title: 'Your Top 5 Gifts', sub: 'With ministry recommendations' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: i < 2 ? '16px' : 0 }}>
                <div style={{ width: '48px', height: '48px', backgroundColor: COLORS.goldPale, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>{item.icon}</div>
                <div>
                  <div style={{ fontWeight: '700', color: COLORS.burgundy }}>{item.title}</div>
                  <div style={{ fontSize: '13px', color: COLORS.gray }}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.card}>
            <label style={styles.label}>Your Name *</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" style={styles.input} />

            <label style={styles.label}>Your Email *</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" style={{...styles.input, marginBottom: '8px'}} />
            <p style={{ fontSize: '12px', color: COLORS.gray, margin: 0 }}>A ministry leader may follow up with you about your results.</p>
          </div>

          <button onClick={() => name && email ? setStage('questions') : alert('Please enter your name and email.')} style={{ ...styles.goldBtn, opacity: name && email ? 1 : 0.6, cursor: name && email ? 'pointer' : 'not-allowed' }}>
            Begin Assessment →
          </button>
        </div>
      </div>
    );
  }

  // ============================================================
  // RESUME SCREEN
  // ============================================================
  if (stage === 'resume') {
    const answeredCount = Object.keys(answers).filter(k => !k.startsWith('scenario_')).length;
    return (
      <div style={styles.container}>
        <div style={styles.headerGradient}>
          <div style={styles.headerPattern} />
          <h1 style={styles.logo}>NEW EMMANUEL</h1>
          <div style={styles.divider}>━━━ ✦ ━━━</div>
          <p style={styles.motto}>Belong. Grow. Flourish.</p>
        </div>

        <div style={styles.content}>
          <h2 style={styles.title}>Welcome Back!</h2>
          <p style={styles.subtitle}>You have a saved assessment in progress.</p>

          <div style={{...styles.card, textAlign: 'center'}}>
            <div style={{ fontSize: '56px', fontWeight: '800', color: COLORS.burgundy }}>{answeredCount}</div>
            <div style={{ color: COLORS.gray, marginBottom: '24px' }}>of {totalQuestions} questions answered</div>
            <button onClick={() => setStage('questions')} style={styles.goldBtn}>Continue Assessment →</button>
            <button onClick={startOver} style={styles.secondaryBtn}>Start Over</button>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // MAIN QUESTIONS
  // ============================================================
  if (stage === 'questions') {
    const question = allQuestions[currentIndex];
    const responses = [
      { value: 5, label: "That's Me", sublabel: "Consistently", bg: COLORS.gold, color: COLORS.burgundyDark },
      { value: 4, label: "Often", sublabel: "Usually", bg: COLORS.goldLight, color: COLORS.burgundyDark },
      { value: 3, label: "Sometimes", sublabel: "Depends", bg: COLORS.grayLight, color: COLORS.black },
      { value: 2, label: "Seldom", sublabel: "Rarely", bg: '#F5F5F5', color: COLORS.gray },
      { value: 1, label: "Not Me", sublabel: "Never", bg: '#EBEBEB', color: COLORS.gray },
    ];

    return (
      <div style={styles.container}>
        <div style={{ backgroundColor: COLORS.burgundy, padding: '16px 20px', textAlign: 'center' }}>
          <div style={{ color: COLORS.white, fontSize: '16px', fontWeight: '700', letterSpacing: '1px' }}>NEW EMMANUEL</div>
          <div style={{ color: COLORS.gold, fontSize: '12px', marginTop: '2px' }}>Spiritual Gifts Assessment</div>
        </div>

        <div style={styles.progressContainer}>
          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${getProgress()}%` }} />
          </div>
          <div style={styles.progressText}>{getQuestionNumber()} of {totalQuestions}</div>
        </div>

        <div style={styles.content}>
          <div style={{ backgroundColor: COLORS.goldPale, padding: '8px 14px', borderRadius: '20px', display: 'inline-block', marginBottom: '20px', fontSize: '12px', fontWeight: '600', color: COLORS.burgundy }}>
            {question.type === 'B' && '📋 Based on your actions'}
            {question.type === 'O' && '🎯 Based on results'}
            {question.type === 'E' && '👥 What others observe'}
            {question.type === 'D' && '🔍 What fits you best'}
            {question.type === 'I' && '💭 Your natural instinct'}
            {question.type === 'R' && '💭 Your honest response'}
          </div>

          <p style={styles.questionText}>{question.text}</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {responses.map((r) => (
              <button key={r.value} onClick={() => handleMainAnswer(r.value)} style={{ ...styles.responseBtn, backgroundColor: r.bg, color: r.color }}>
                <span>{r.label}</span>
                <span style={{ fontSize: '12px', opacity: 0.8 }}>{r.sublabel}</span>
              </button>
            ))}
            {question.noOpp && (
              <button onClick={() => handleMainAnswer('no-opp')} style={{ ...styles.responseBtn, backgroundColor: COLORS.white, color: COLORS.burgundy, border: `2px dashed ${COLORS.burgundy}`, marginTop: '8px', justifyContent: 'center' }}>
                I have not had opportunity
              </button>
            )}
          </div>
          <p style={{ fontSize: '12px', color: COLORS.gray, textAlign: 'center', marginTop: '24px' }}>Answer honestly. If unsure, go with your first instinct.</p>
        </div>
      </div>
    );
  }

  // ============================================================
  // SCENARIO QUESTIONS
  // ============================================================
  if (stage === 'scenarios') {
    const scenario = scenarioQuestions[currentIndex];

    return (
      <div style={styles.container}>
        <div style={{ backgroundColor: COLORS.burgundy, padding: '16px 20px', textAlign: 'center' }}>
          <div style={{ color: COLORS.white, fontSize: '16px', fontWeight: '700', letterSpacing: '1px' }}>NEW EMMANUEL</div>
          <div style={{ color: COLORS.gold, fontSize: '12px', marginTop: '2px' }}>Spiritual Gifts Assessment</div>
        </div>

        <div style={styles.progressContainer}>
          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${getProgress()}%` }} />
          </div>
          <div style={styles.progressText}>{getQuestionNumber()} of {totalQuestions}</div>
        </div>

        <div style={styles.content}>
          <div style={{ backgroundColor: COLORS.burgundy, color: COLORS.white, padding: '8px 14px', borderRadius: '20px', display: 'inline-block', marginBottom: '20px', fontSize: '12px', fontWeight: '600' }}>
            🎭 Scenario {currentIndex + 1} of {scenarioQuestions.length}
          </div>

          <p style={styles.questionText}>{scenario.text}</p>

          <div>
            {scenario.options.map((opt, idx) => (
              <button key={idx} onClick={() => handleScenarioAnswer(opt.gift)} style={styles.scenarioOption}>
                <span style={styles.optionLetter}>{String.fromCharCode(65 + idx)}</span>
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
          <p style={{ fontSize: '12px', color: COLORS.gray, textAlign: 'center', marginTop: '16px' }}>All options are valid. Choose what feels most natural to you.</p>
        </div>
      </div>
    );
  }

  // ============================================================
  // RESULTS
  // ============================================================
  if (stage === 'results') {
    const primaryGift = results[0];
    const primaryGiftData = gifts[primaryGift.key];
    const otherGifts = results.slice(1);

    return (
      <div style={styles.container}>
        <div style={styles.headerGradient}>
          <div style={styles.headerPattern} />
          <h1 style={{...styles.logo, fontSize: '28px'}}>NEW EMMANUEL</h1>
          <div style={styles.divider}>━━━ ✦ ━━━</div>
          <p style={{...styles.motto, fontSize: '18px'}}>Your Spiritual Gifts</p>
          {name && <p style={{ marginTop: '8px', fontSize: '16px', opacity: 0.9, position: 'relative' }}>{name}</p>}
        </div>

        <div style={styles.content}>
          {submitError && (
            <div style={{ backgroundColor: '#FEF2F2', color: COLORS.error, padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' }}>
              {submitError}
            </div>
          )}

          {/* Primary Gift Card */}
          <div style={styles.primaryGiftCard}>
            <div style={styles.headerPattern} />
            <div style={{...styles.badge, position: 'relative'}}>Your #1 Gift</div>
            <div style={{ fontSize: '32px', fontWeight: '800', marginBottom: '8px', position: 'relative' }}>{primaryGiftData.name}</div>
            <div style={{ fontSize: '48px', fontWeight: '800', color: COLORS.gold, marginBottom: '16px', position: 'relative' }}>{primaryGift.percentage}%</div>
            {primaryGift.insufficientData && (
              <div style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: COLORS.gold, padding: '4px 12px', borderRadius: '12px', fontSize: '11px', fontWeight: '600', display: 'inline-block', marginBottom: '12px', position: 'relative' }}>Limited Data</div>
            )}
            <p style={{ fontSize: '15px', lineHeight: '1.7', opacity: 0.95, marginBottom: '20px', position: 'relative' }}>{primaryGiftData.description}</p>
            <div style={{ padding: '16px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', position: 'relative' }}>
              <div style={{ fontSize: '12px', fontWeight: '700', color: COLORS.gold, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px' }}>Ministry Areas</div>
              <div style={{ fontSize: '14px', lineHeight: '1.6' }}>{primaryGiftData.ministry}</div>
            </div>
            <div style={{ marginTop: '12px', fontSize: '12px', opacity: 0.7, fontStyle: 'italic', position: 'relative' }}>{primaryGiftData.scripture}</div>
          </div>

          {/* Other Gifts */}
          <h3 style={{ color: COLORS.burgundy, fontSize: '18px', marginBottom: '16px', fontWeight: '700' }}>Your Other Top Gifts</h3>
          {otherGifts.map((result, idx) => {
            const giftData = gifts[result.key];
            return (
              <div key={result.key} style={styles.resultCard}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '36px', height: '36px', backgroundColor: COLORS.burgundy, color: COLORS.white, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '16px' }}>{idx + 2}</div>
                    <div style={{ fontSize: '18px', fontWeight: '700', color: COLORS.burgundy }}>{giftData.name}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '20px', fontWeight: '800', color: COLORS.gold }}>{result.percentage}%</span>
                    {result.insufficientData && <span style={styles.insufficientBadge}>Limited Data</span>}
                  </div>
                </div>
                <div style={{ backgroundColor: COLORS.grayLight, borderRadius: '6px', height: '8px', marginBottom: '12px', overflow: 'hidden' }}>
                  <div style={{ backgroundColor: COLORS.gold, height: '100%', width: `${result.percentage}%`, borderRadius: '6px' }} />
                </div>
                <p style={{ fontSize: '14px', color: COLORS.gray, lineHeight: '1.6', margin: '0 0 8px 0' }}>{giftData.description.substring(0, 150)}...</p>
                <p style={{ fontSize: '11px', color: COLORS.gray, fontStyle: 'italic', margin: 0 }}>{giftData.scripture}</p>
              </div>
            );
          })}

          {/* What's Next */}
          <div style={{ backgroundColor: COLORS.goldPale, borderRadius: '16px', padding: '24px', marginTop: '24px', textAlign: 'center', border: `2px solid ${COLORS.gold}` }}>
            <h3 style={{ color: COLORS.burgundy, fontSize: '20px', marginBottom: '12px', fontWeight: '700' }}>What's Next?</h3>
            <p style={{ fontSize: '15px', color: COLORS.gray, lineHeight: '1.7', marginBottom: '16px' }}>Your gifts exist to build up the body and advance the mission. A ministry leader will follow up with you to discuss how you can put these gifts to work at New Emmanuel.</p>
            <p style={{ fontSize: '14px', color: COLORS.burgundy, fontWeight: '600', fontStyle: 'italic' }}>"From him the whole body, joined and held together by every supporting ligament, grows and builds itself up in love, as each part does its work."</p>
            <p style={{ fontSize: '12px', color: COLORS.gray, marginTop: '8px' }}>Ephesians 4:16</p>
          </div>

          {/* Action Buttons */}
          <div style={{ marginTop: '24px' }}>
            <button onClick={handleEmailResults} style={styles.goldBtn}>📧 Email Results to Myself</button>
            {showEmailSent && <div style={{ textAlign: 'center', color: COLORS.success, marginTop: '8px', fontWeight: '600' }}>✓ Email client opened!</div>}
            <button onClick={handleShare} style={styles.secondaryBtn}>📤 Share My Results</button>
            <button onClick={startOver} style={{...styles.secondaryBtn, color: COLORS.gray, borderColor: COLORS.grayLight}}>Take Assessment Again</button>
          </div>

          {/* Footer */}
          <div style={{ textAlign: 'center', padding: '24px 0', color: COLORS.gray, fontSize: '12px' }}>
            <div style={{ color: COLORS.gold, marginBottom: '8px' }}>━━━ ✦ ━━━</div>
            New Emmanuel Baptist Church<br />
            <span style={{ color: COLORS.gold, fontStyle: 'italic' }}>Belong. Grow. Flourish.</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
