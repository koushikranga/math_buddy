import { useState } from "react";

const flowData = {
  onboarding: {
    title: "Onboarding & Setup",
    color: "#6C5CE7",
    screens: [
      {
        id: "splash",
        name: "Splash Screen",
        desc: "App logo animation with Math Buddy mascot waving",
        next: ["login"],
      },
      {
        id: "login",
        name: "Login / Sign Up",
        desc: "Options: Google, Phone OTP, Parent email. New users go to profile setup, returning users go to Home.",
        next: ["profile_setup", "home"],
      },
      {
        id: "profile_setup",
        name: "Profile Setup",
        desc: "Step 1: Enter name, pick avatar. Step 2: Select Class (1–12). Step 3: Select Board (CBSE/State). Step 4: AI generates personalized learning path.",
        next: ["welcome_tour"],
      },
      {
        id: "welcome_tour",
        name: "Welcome Tour",
        desc: "5-screen interactive walkthrough: Meet the mascot → Explore classes → Try a mini activity → See rewards → Ready to learn!",
        next: ["home"],
      },
    ],
  },
  home: {
    title: "Home & Navigation",
    color: "#0984E3",
    screens: [
      {
        id: "home",
        name: "Home Screen",
        desc: "Daily greeting with mascot. Shows: Continue Learning card, Daily Challenge, Streak counter, Quick access tiles (My Class, Quiz Arena, Rewards, Homework). Bottom nav: Home | Explore | Quiz | Profile.",
        next: ["class_select", "daily_challenge", "quiz_arena", "rewards_store", "homework_hub", "profile"],
      },
      {
        id: "daily_challenge",
        name: "Daily Challenge",
        desc: "1 fun problem per day (AI-picked based on weak areas). Timer + animation. Correct = bonus 25 pts + confetti. Wrong = encouraging hint + 5 pts for trying.",
        next: ["home"],
      },
    ],
  },
  learning: {
    title: "Learning Journey",
    color: "#00B894",
    screens: [
      {
        id: "class_select",
        name: "My Class Dashboard",
        desc: "Shows all chapters for the selected class as a visual roadmap (path/map style). Each chapter = a node on the path. Locked chapters greyed out. Progress % shown per chapter. Current chapter glows.",
        next: ["chapter_view"],
      },
      {
        id: "chapter_view",
        name: "Chapter Hub",
        desc: "Chapter title + illustration. 6 tabs: Topics | Activities | Exercises | Quiz | Homework | Notes. Progress ring showing overall chapter completion. 'Start Learning' button for first incomplete topic.",
        next: ["topic_list", "activity_center", "exercise_hub", "chapter_quiz", "homework_hub", "chapter_notes"],
      },
      {
        id: "topic_list",
        name: "Topic List",
        desc: "All topics within the chapter listed as cards. Each card shows: topic name, duration, status (locked/in-progress/completed), star rating. Topics unlock sequentially.",
        next: ["video_lesson"],
      },
      {
        id: "video_lesson",
        name: "Video Lesson Screen",
        desc: "Video player with: playback controls, speed toggle (0.5x–2x), subtitle toggle, bookmark button. Below video: 'Worked Examples' expandable section (2–4 examples with step-by-step). 'Key Takeaways' card. CTA button: 'Practice Now →'",
        next: ["worked_examples"],
      },
      {
        id: "worked_examples",
        name: "Worked Examples",
        desc: "Step-by-step walkthrough of 2–4 problems. Each step revealed one tap at a time with 'Why this step?' tooltip. Difficulty tags: Easy → Medium → Tricky. 'Got it! Let's practice' button at end.",
        next: ["activity_center", "exercise_hub"],
      },
    ],
  },
  activities: {
    title: "Interactive Activities",
    color: "#FDCB6E",
    screens: [
      {
        id: "activity_center",
        name: "Activity Center",
        desc: "Grid of interactive activities for the current topic/chapter. Each card shows: activity type icon, name, estimated time, reward points. Types vary by class level (drag-drop, sandbox, simulation, detective game).",
        next: ["activity_play"],
      },
      {
        id: "activity_play",
        name: "Activity Play Screen",
        desc: "Full-screen interactive canvas. Top bar: timer + hint button + points earned. After 2 wrong attempts → animated hint nudge. Correct actions → sparkle effects + point popup. Completion → summary card with stars (1–3) + points earned.",
        next: ["activity_complete"],
      },
      {
        id: "activity_complete",
        name: "Activity Complete",
        desc: "Celebration animation. Stars earned (1–3). Points awarded. 'Try Again for 3 Stars' or 'Continue to Exercises →' buttons. Share achievement option.",
        next: ["exercise_hub", "activity_center"],
      },
    ],
  },
  exercises: {
    title: "Exercise & Practice",
    color: "#E17055",
    screens: [
      {
        id: "exercise_hub",
        name: "Exercise Hub",
        desc: "Three tiers displayed as levels: Warm-Up (green) → Practice (orange) → Challenge (red). Each tier shows question count and completion status. Must clear Warm-Up to unlock Practice, etc. AI-recommended 'Focus Practice' section at top for weak areas.",
        next: ["exercise_solve"],
      },
      {
        id: "exercise_solve",
        name: "Exercise Solving Screen",
        desc: "Question displayed prominently with visuals/diagrams. Answer input: MCQ bubbles / number pad / free text / scratchpad. Bottom toolbar: Hint (3 levels) | Skip | Bookmark. Progress bar at top. Instant feedback on submit: ✓ green flash + points or ✗ gentle shake + 'Try again' or 'See hint'.",
        next: ["exercise_solution"],
      },
      {
        id: "exercise_solution",
        name: "Step-by-Step Solution",
        desc: "Full solution revealed step by step (tap to advance). Each step has a 'Why?' explanation toggle. 'Similar Problem' button to practice the same concept. 'Next Question →' button.",
        next: ["exercise_solve", "exercise_complete"],
      },
      {
        id: "exercise_complete",
        name: "Exercise Set Complete",
        desc: "Score card: X/Y correct, accuracy %, time taken. Stars earned. Points awarded. Weak question review: list of incorrect Qs with 'Retry' option. 'Next: Chapter Quiz →' or 'More Practice' buttons.",
        next: ["chapter_quiz", "exercise_hub"],
      },
    ],
  },
  quiz: {
    title: "Quiz Arena",
    color: "#D63031",
    screens: [
      {
        id: "quiz_arena",
        name: "Quiz Arena (from Home)",
        desc: "Three modes: Chapter Quiz (per chapter), Quick Quiz (AI-generated 5 Qs on any topic), Challenge a Friend (multiplayer). Leaderboard preview at top. 'Quiz of the Day' featured banner.",
        next: ["chapter_quiz", "quick_quiz", "friend_challenge"],
      },
      {
        id: "chapter_quiz",
        name: "Chapter Quiz",
        desc: "Pre-quiz screen: chapter name, question count (10–15), time limit (if applicable), best score. 'Start Quiz' button. During quiz: question + options, timer bar (Classes 6+), progress dots, live score. No back-navigation (prevents cheating).",
        next: ["quiz_result"],
      },
      {
        id: "quick_quiz",
        name: "Quick Quiz",
        desc: "AI selects 5 questions from topics the student has studied. Mix of difficulties. Untimed. Great for quick revision.",
        next: ["quiz_result"],
      },
      {
        id: "friend_challenge",
        name: "Challenge a Friend",
        desc: "Select a friend or get matched. Both answer same 5 Qs simultaneously. Live progress indicators. Winner gets bonus points. Loser gets encouragement + retry option.",
        next: ["quiz_result"],
      },
      {
        id: "quiz_result",
        name: "Quiz Results",
        desc: "Big score display with animation. Breakdown: correct/wrong/skipped. Time taken. Points + badges earned. ≥60% = Chapter Badge unlocked. 'Review Mistakes' button (shows each wrong Q with correct solution). 'Retake Quiz' (reshuffled Qs) or 'Continue Learning →'.",
        next: ["chapter_view", "quiz_arena", "home"],
      },
    ],
  },
  homework: {
    title: "Homework System",
    color: "#A29BFE",
    screens: [
      {
        id: "homework_hub",
        name: "Homework Hub",
        desc: "List of assigned homework sheets. Each card: topic name, question count, due date, status (pending/submitted/graded). Filter: All | Pending | Completed. Streak counter for on-time submissions.",
        next: ["homework_solve"],
      },
      {
        id: "homework_solve",
        name: "Homework Solving",
        desc: "Similar to exercise screen but with: 'Think & Write' open-ended Q (text input or photo upload of handwritten answer). 'Real-Life Connection' Q highlighted with a special icon. Scratchpad available. Save & Resume supported.",
        next: ["homework_submit"],
      },
      {
        id: "homework_submit",
        name: "Homework Submission & Feedback",
        desc: "Submit confirmation. AI auto-grades objective Qs instantly. Subjective Qs graded with AI feedback within seconds: correctness score, clarity notes, improvement suggestions. Overall score + points earned. Teacher/parent notification sent.",
        next: ["homework_hub"],
      },
    ],
  },
  notes: {
    title: "Chapter Notes",
    color: "#00CEC9",
    screens: [
      {
        id: "chapter_notes",
        name: "Chapter Notes Hub",
        desc: "Swipeable card-based layout with 7 sections: Key Concepts | Formulas | Common Mistakes | Solved Examples | Vocabulary | Tips & Mnemonics | Fun Facts. Each section is a colorful card. Download as PDF button. Text-to-Speech toggle (Classes 1–5).",
        next: ["notes_detail"],
      },
      {
        id: "notes_detail",
        name: "Notes Detail View",
        desc: "Full-screen view of a notes section. Rich formatting: highlighted formulas, mini-illustrations, color-coded boxes. Bookmark option. Share option. 'Quiz Me on This' button for instant revision.",
        next: ["chapter_notes", "chapter_quiz"],
      },
    ],
  },
  rewards: {
    title: "Rewards & Gamification",
    color: "#E84393",
    screens: [
      {
        id: "rewards_store",
        name: "Rewards Dashboard",
        desc: "Total points display. Current level + XP bar to next level. Tabs: My Badges | Leaderboard | Reward Store | Certificates. Animated mascot wearing items the student has redeemed.",
        next: ["badge_gallery", "leaderboard", "store", "certificates"],
      },
      {
        id: "badge_gallery",
        name: "Badge Gallery",
        desc: "All badges displayed in a grid. Earned badges in color, locked badges greyed with unlock criteria shown. Categories: Chapter Master, Speed Star, Streak King, Perfect Score, Helper, etc. Tap badge = animation + details.",
        next: ["rewards_store"],
      },
      {
        id: "leaderboard",
        name: "Leaderboard",
        desc: "Tabs: Class | School | Global. Weekly reset. Shows top 10 + student's own rank. Anonymized names for privacy. 'Challenge #1' button for friendly competition.",
        next: ["friend_challenge", "rewards_store"],
      },
      {
        id: "store",
        name: "Reward Store",
        desc: "Spend points on: avatar outfits, mascot accessories, fun math mini-games, bonus 'Did You Know' videos, custom themes. Items displayed as shop cards with point costs.",
        next: ["rewards_store"],
      },
      {
        id: "certificates",
        name: "Certificates",
        desc: "Digital certificates for: chapter completion, class completion, quiz achievements. Download & share options. Personalized with student name and date.",
        next: ["rewards_store"],
      },
    ],
  },
  profile: {
    title: "Profile & Settings",
    color: "#636E72",
    screens: [
      {
        id: "profile",
        name: "Profile Screen",
        desc: "Avatar + name + level badge. Stats overview: total points, chapters completed, quiz accuracy %, current streak. 'My Learning Path' — visual progress across all chapters. Settings gear icon.",
        next: ["settings", "parent_dashboard", "ai_recommendations"],
      },
      {
        id: "settings",
        name: "Settings",
        desc: "Change class/board. Notification preferences. Sound/music toggle. Language preference. Dark mode. Parental controls (PIN protected): screen time limits, content filters. Account management.",
        next: ["profile"],
      },
      {
        id: "parent_dashboard",
        name: "Parent / Teacher Dashboard",
        desc: "PIN-protected access. Overview: time spent, topics completed this week, quiz scores trend graph. AI insights: strength/weakness summary, recommended focus areas. Homework completion log. Option to assign custom practice. Downloadable progress report.",
        next: ["profile"],
      },
      {
        id: "ai_recommendations",
        name: "AI Smart Recommendations",
        desc: "Personalized 'For You' page. Sections: 'Practice These' (weak topics), 'Ready for Next' (suggested next topics), 'Revise Before Quiz' (topics due for revision), 'Fun Break' (math games/puzzles). All AI-driven based on performance data.",
        next: ["exercise_hub", "activity_center", "video_lesson"],
      },
    ],
  },
};

const sectionOrder = [
  "onboarding",
  "home",
  "learning",
  "activities",
  "exercises",
  "quiz",
  "homework",
  "notes",
  "rewards",
  "profile",
];

const allScreens = {};
sectionOrder.forEach((key) => {
  flowData[key].screens.forEach((s) => {
    allScreens[s.id] = { ...s, section: key, color: flowData[key].color };
  });
});

function ScreenCard({ screen, isSelected, onClick, isHighlighted }) {
  const sectionColor = flowData[screen.section]?.color || "#999";
  return (
    <div
      onClick={onClick}
      style={{
        background: isSelected
          ? `linear-gradient(135deg, ${sectionColor}15, ${sectionColor}25)`
          : isHighlighted
          ? `${sectionColor}08`
          : "#fff",
        border: isSelected
          ? `2px solid ${sectionColor}`
          : isHighlighted
          ? `2px dashed ${sectionColor}60`
          : "1.5px solid #e2e8f0",
        borderRadius: 14,
        padding: "16px 18px",
        cursor: "pointer",
        transition: "all 0.25s ease",
        boxShadow: isSelected
          ? `0 4px 20px ${sectionColor}30`
          : "0 1px 4px rgba(0,0,0,0.04)",
        transform: isSelected ? "scale(1.02)" : "scale(1)",
        position: "relative",
      }}
    >
      {isHighlighted && (
        <div
          style={{
            position: "absolute",
            top: 8,
            right: 10,
            fontSize: 10,
            color: sectionColor,
            fontWeight: 600,
            background: `${sectionColor}15`,
            padding: "2px 8px",
            borderRadius: 20,
          }}
        >
          LINKED
        </div>
      )}
      <div
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: isSelected ? sectionColor : "#1a202c",
          marginBottom: 6,
          lineHeight: 1.3,
        }}
      >
        {screen.name}
      </div>
      <div
        style={{
          fontSize: 12.5,
          color: "#4a5568",
          lineHeight: 1.55,
        }}
      >
        {screen.desc}
      </div>
      {screen.next && screen.next.length > 0 && (
        <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 4 }}>
          {screen.next.map((nid) => {
            const target = allScreens[nid];
            return (
              <span
                key={nid}
                style={{
                  fontSize: 10,
                  background: target ? `${target.color}15` : "#f1f5f9",
                  color: target ? target.color : "#64748b",
                  padding: "2px 8px",
                  borderRadius: 20,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                → {target?.name || nid}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function MathBuddyAppFlow() {
  const [selectedScreen, setSelectedScreen] = useState(null);
  const [activeSection, setActiveSection] = useState(null);

  const highlightedScreens = selectedScreen
    ? allScreens[selectedScreen]?.next || []
    : [];

  const sectionsToShow = activeSection
    ? [activeSection]
    : sectionOrder;

  return (
    <div
      style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        background: "#f8fafc",
        minHeight: "100vh",
        padding: "32px 24px",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 800,
            background: "linear-gradient(135deg, #6C5CE7, #0984E3, #00B894)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            margin: 0,
          }}
        >
          Math Buddy — Complete App Flow
        </h1>
        <p style={{ color: "#64748b", fontSize: 14, marginTop: 8 }}>
          Tap any screen card to see where it connects. Use section filters to focus.
        </p>
      </div>

      {/* Section Filters */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          justifyContent: "center",
          marginBottom: 28,
        }}
      >
        <button
          onClick={() => { setActiveSection(null); setSelectedScreen(null); }}
          style={{
            padding: "6px 16px",
            borderRadius: 20,
            border: activeSection === null ? "2px solid #334155" : "1.5px solid #cbd5e1",
            background: activeSection === null ? "#334155" : "#fff",
            color: activeSection === null ? "#fff" : "#475569",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          All Sections
        </button>
        {sectionOrder.map((key) => (
          <button
            key={key}
            onClick={() => {
              setActiveSection(activeSection === key ? null : key);
              setSelectedScreen(null);
            }}
            style={{
              padding: "6px 16px",
              borderRadius: 20,
              border:
                activeSection === key
                  ? `2px solid ${flowData[key].color}`
                  : "1.5px solid #cbd5e1",
              background:
                activeSection === key ? `${flowData[key].color}15` : "#fff",
              color: activeSection === key ? flowData[key].color : "#475569",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {flowData[key].title}
          </button>
        ))}
      </div>

      {/* Flow Sections */}
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {sectionsToShow.map((sectionKey) => {
          const section = flowData[sectionKey];
          return (
            <div key={sectionKey} style={{ marginBottom: 36 }}>
              {/* Section Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: `linear-gradient(135deg, ${section.color}, ${section.color}CC)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: 16,
                    flexShrink: 0,
                  }}
                >
                  {sectionOrder.indexOf(sectionKey) + 1}
                </div>
                <div>
                  <h2
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#1a202c",
                      margin: 0,
                    }}
                  >
                    {section.title}
                  </h2>
                  <p
                    style={{
                      fontSize: 12,
                      color: "#94a3b8",
                      margin: 0,
                    }}
                  >
                    {section.screens.length} screen{section.screens.length > 1 ? "s" : ""}
                  </p>
                </div>
              </div>

              {/* Screen Cards Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                  gap: 14,
                }}
              >
                {section.screens.map((screen) => (
                  <ScreenCard
                    key={screen.id}
                    screen={{ ...screen, section: sectionKey }}
                    isSelected={selectedScreen === screen.id}
                    isHighlighted={highlightedScreens.includes(screen.id)}
                    onClick={() =>
                      setSelectedScreen(
                        selectedScreen === screen.id ? null : screen.id
                      )
                    }
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* User Journey Summary */}
      <div
        style={{
          maxWidth: 1100,
          margin: "40px auto 0",
          background: "linear-gradient(135deg, #1a202c, #2d3748)",
          borderRadius: 18,
          padding: "28px 32px",
          color: "#fff",
        }}
      >
        <h3 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 16px" }}>
          Core User Journey (Happy Path)
        </h3>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            alignItems: "center",
          }}
        >
          {[
            { label: "Open App", color: "#6C5CE7" },
            { label: "Login/Signup", color: "#6C5CE7" },
            { label: "Home Screen", color: "#0984E3" },
            { label: "Select Chapter", color: "#00B894" },
            { label: "Watch Video", color: "#00B894" },
            { label: "Worked Examples", color: "#00B894" },
            { label: "Try Activity", color: "#FDCB6E" },
            { label: "Solve Exercises", color: "#E17055" },
            { label: "Take Quiz", color: "#D63031" },
            { label: "Earn Rewards", color: "#E84393" },
            { label: "Do Homework", color: "#A29BFE" },
            { label: "Review Notes", color: "#00CEC9" },
          ].map((step, i, arr) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  background: `${step.color}30`,
                  color: step.color,
                  padding: "5px 14px",
                  borderRadius: 20,
                  fontSize: 12,
                  fontWeight: 700,
                  border: `1.5px solid ${step.color}50`,
                  whiteSpace: "nowrap",
                }}
              >
                {step.label}
              </span>
              {i < arr.length - 1 && (
                <span style={{ color: "#4a5568", fontSize: 16 }}>→</span>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 24, borderTop: "1px solid #4a556840", paddingTop: 20 }}>
          <h4 style={{ fontSize: 14, fontWeight: 700, margin: "0 0 12px", color: "#cbd5e1" }}>
            Total Screens: {Object.keys(allScreens).length} unique screens across {sectionOrder.length} sections
          </h4>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 8 }}>
            {sectionOrder.map((key) => (
              <div
                key={key}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 12,
                  color: "#94a3b8",
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: flowData[key].color,
                    flexShrink: 0,
                  }}
                />
                {flowData[key].title}: {flowData[key].screens.length} screens
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
