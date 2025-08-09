import { useState } from "react";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Checkbox } from "./components/ui/checkbox";
import { Input } from "./components/ui/input";
import { Progress } from "./components/ui/progress";
import {
  HomeIcon,
  BrainIcon,
  BookOpenIcon,
  BotIcon,
  LogOutIcon,
  UserIcon,
  PlayIcon,
  CheckCircleIcon,
  ClockIcon,
  User2Icon,
  UserCircleIcon
} from "lucide-react";

export default function PerfilamientoIA() {
  const [screen, setScreen] = useState("welcome");
  const [unlockedStages, setUnlockedStages] = useState(["welcome"]);

  const unlockStage = (stage) => {
    if (!unlockedStages.includes(stage)) {
      setUnlockedStages([...unlockedStages, stage]);
    }
  };

  const getActiveMenuKey = () => {
    switch (screen) {
      case "profiling":
      case "results":
        return "profiling";
      case "learning-path":
      case "sql-course":
        return "learning-path";
      case "mock-interview":
        return "mock-interview";
      case "welcome":
      default:
        return "welcome";
    }
  };

  const Menu = () => (
    <div className="w-full sm:w-60 bg-white shadow-md h-screen p-4 space-y-4">
      <h2 className="text-lg font-bold text-[#0077B5] mb-6">LinkedIn CPP</h2>
      <div className="space-y-2">
        <Button variant="ghost" className={`w-full flex justify-start items-center gap-2 border-l-4 ${getActiveMenuKey() === "welcome" ? "border-[#0077B5] bg-[#E8F4FB] font-semibold" : "border-transparent"}`} onClick={() => setScreen("welcome")}>
          <HomeIcon className="w-5 h-5" /> <span className="text-sm">Home</span>
        </Button>
        <Button variant="ghost" disabled={!unlockedStages.includes("profiling")} className={`w-full flex justify-start items-center gap-2 border-l-4 ${getActiveMenuKey() === "profiling" ? "border-[#0077B5] bg-[#E8F4FB] font-semibold" : "border-transparent"} ${!unlockedStages.includes("profiling") ? "opacity-50 cursor-not-allowed" : ""}`} onClick={() => setScreen("profiling")}> 
          <BrainIcon className="w-5 h-5" /> <span className="text-sm">Profiling AI Tool</span> 
        </Button>
        <Button variant="ghost" disabled={!unlockedStages.includes("learning-path")} className={`w-full flex justify-start items-center gap-2 border-l-4 ${getActiveMenuKey() === "learning-path" ? "border-[#0077B5] bg-[#E8F4FB] font-semibold" : "border-transparent"} ${!unlockedStages.includes("learning-path") ? "opacity-50 cursor-not-allowed" : ""}`} onClick={() => setScreen("learning-path")}> 
          <BookOpenIcon className="w-5 h-5" /> <span className="text-sm">Learning Path</span> 
        </Button>
        <Button variant="ghost" disabled={!unlockedStages.includes("mock-interview")} className={`w-full flex justify-start items-center gap-2 border-l-4 ${getActiveMenuKey() === "mock-interview" ? "border-[#0077B5] bg-[#E8F4FB] font-semibold" : "border-transparent"} ${!unlockedStages.includes("mock-interview") ? "opacity-50 cursor-not-allowed" : ""}`} onClick={() => setScreen("mock-interview")}> 
          <BotIcon className="w-5 h-5" /> <span className="text-sm">Interview Coach</span> 
        </Button>
      </div>
    </div>
  );

  const Header = () => (
    <div className="bg-[#0077B5] text-white py-3 px-4 sm:px-6 shadow-md flex justify-between items-center">
      <h1 className="text-base sm:text-lg font-semibold">LinkedIn College Premium Plan</h1>
      <div className="flex items-center space-x-3">
        <Button variant="ghost" className="text-white hover:text-gray-200 px-2 flex flex-col items-center">
          <UserIcon className="w-5 h-5" />
          <span className="hidden sm:inline text-sm mt-1">Profile</span>
        </Button>
        <Button variant="ghost" className="text-white hover:text-gray-200 px-2">
          <LogOutIcon className="w-5 h-5 mr-1" /> <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </div>
  );

  const ContentWrapper = ({ children }) => (
    <div className="flex flex-col sm:flex-row">
      <Menu />
      <div className="flex-1 min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 p-4 sm:p-6 bg-gray-50">{children}</div>
      </div>
    </div>
  );

  const WelcomeScreen = ({ onStart }) => (
    <Card className="w-full max-w-md sm:max-w-xl mx-auto shadow-xl">
      <CardContent className="p-6 sm:p-8 text-center">
        <h1 className="text-xl sm:text-2xl font-bold text-[#0077B5] mb-4">
          Welcome to LinkedIn College Premium Plan
        </h1>
        <p className="text-gray-700 mb-6 text-sm sm:text-base">
          Personalized tools to unlock your professional future.
        </p>
        <Button className="bg-[#0077B5] hover:bg-[#005f93] text-white w-full rounded-full" onClick={() => {
          unlockStage("profiling");
          setScreen("profiling");
        }}>Start Profiling Test</Button>
      </CardContent>
    </Card>
  );

  const ProfilingScreen = () => (
    <div className="max-w-3xl mx-auto bg-white p-6 sm:p-8 rounded-lg shadow-md space-y-6 overflow-y-auto max-h-[calc(100vh-120px)]">
      <h2 className="text-xl sm:text-2xl font-semibold text-[#0077B5] text-center">
        Discover Your Ideal Role with Artificial Intelligence
      </h2>

      <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner">
        <div className="bg-[#0077B5] h-4 rounded-full text-white text-xs flex items-center justify-center" style={{ width: '40%' }}>
          Step 2 of 5 – Skills & Interests
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <p className="font-medium text-gray-700 mb-2">What technologies do you know?</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {['SQL', 'Python', 'Excel', 'Data Visualization', 'Power BI', 'R'].map((tech) => (
              <label key={tech} className="flex items-center space-x-3 border border-gray-300 rounded-lg p-3 bg-white hover:shadow-sm hover:border-[#0077B5] transition-all duration-200">
                <Checkbox id={`tech-${tech}`} />
                <span>{tech}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <p className="font-medium text-gray-700 mb-2">What kind of projects do you enjoy?</p>
          <div className="space-y-2">
            {['Data Analysis', 'Automation', 'Dashboards', 'Storytelling with Data', 'Database Management', 'Predictive Modeling'].map((item) => (
              <label key={item} className="flex items-center space-x-3 border border-gray-300 rounded-lg p-3 bg-white hover:shadow-sm hover:border-[#0077B5] transition-all duration-200">
                <Checkbox id={`projects-${item}`} />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <p className="font-medium text-gray-700 mb-2">How do you prefer to work?</p>
          <div className="space-y-2">
            {['Individually', 'In a team', 'Remote', 'Hybrid', 'On-site', 'Flexible'].map((item) => (
              <label key={item} className="flex items-center space-x-3 border border-gray-300 rounded-lg p-3 bg-white hover:shadow-sm hover:border-[#0077B5] transition-all duration-200">
                <Checkbox id={`workstyle-${item}`} />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <p className="font-medium text-gray-700 mb-2">What kind of tasks motivate you?</p>
          <div className="space-y-2">
            {['Problem Solving', 'Organizing Data', 'Creating Visuals', 'Collaborating with Others', 'Presenting Results', 'Learning New Tools'].map((item) => (
              <label key={item} className="flex items-center space-x-3 border border-gray-300 rounded-lg p-3 bg-white hover:shadow-sm hover:border-[#0077B5] transition-all duration-200">
                <Checkbox id={`tasks-${item}`} />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center">
        <Button className="bg-[#0077B5] hover:bg-[#005f93] text-white px-6 py-2 rounded-full" onClick={() => setScreen("results")}>Analyze Answers</Button>
      </div>
    </div>
  );

  const ResultScreen = () => (
    <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-lg shadow-md space-y-6 overflow-y-auto max-h-[calc(100vh-120px)]">
      <h2 className="text-xl sm:text-2xl font-semibold text-[#0077B5] text-center mb-4">
        Your AI-Based Role Suggestions
      </h2>

      {[{
        role: "Data Analyst",
        match: 92,
        description: "Use data to drive insights and support decision-making across teams.",
        salary: { min: "$45,000", avg: "$60,000", max: "$85,000" },
        selected: true
      }, {
        role: "Business Intelligence Specialist",
        match: 87,
        description: "Design and build dashboards, reports, and tools for business insights.",
        salary: { min: "$50,000", avg: "$65,000", max: "$90,000" },
        selected: false
      }].map((item) => (
        <div key={item.role} className={`border rounded-lg p-5 shadow-sm transition-all ${item.selected ? 'border-[#0077B5] bg-[#E8F4FB]' : 'bg-white'} hover:shadow-md`}>
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">{item.role}</h3>
              <p className="text-sm text-gray-600 mt-1">{item.description}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-[#0077B5] font-medium">Match: {item.match}%</p>
            </div>
          </div>
          <div className="mt-6">
            <p className="text-sm font-semibold text-gray-700 mb-2">Annual Salary Range</p>
            <div className="grid grid-cols-3 gap-4 text-sm text-center">
              <div>
                <p className="font-medium text-gray-500">Min</p>
                <p>{item.salary.min}</p>
              </div>
              <div>
                <p className="font-medium text-gray-500">Average</p>
                <p>{item.salary.avg}</p>
              </div>
              <div>
                <p className="font-medium text-gray-500">Max</p>
                <p>{item.salary.max}</p>
              </div>
            </div>
          </div>
          {item.selected && (
            <div className="text-center mt-6">
              <Button className="bg-[#0077B5] hover:bg-[#005f93] text-white px-6 py-2 rounded-full" onClick={() => {
                unlockStage("learning-path");
                setScreen("learning-path");
              }}>Create Learning Plan for Data Analyst</Button>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const LearningPathScreen = () => {
    const courses = [
      {
        title: "SQL for Data Analysts",
        progress: 80,
        timeLeft: "1h 20m",
        status: "in-progress",
        onClick: () => setScreen("sql-course")
      },
      {
        title: "Data Visualization with Tableau",
        progress: 0,
        timeLeft: "2h 45m",
        status: "not-started"
      },
      {
        title: "Python for Data Analysts",
        progress: 0,
        timeLeft: "3h 10m",
        status: "not-started"
      },
      {
        title: "Effective Communication for the Workplace",
        progress: 0,
        timeLeft: "1h 30m",
        status: "not-started"
      },
    ];

    return (
      <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-lg shadow-md space-y-6 overflow-y-auto max-h-[calc(100vh-120px)]">
        <h2 className="text-xl sm:text-2xl font-semibold text-[#0077B5] text-center">
          Welcome back, your personalized learning path is waiting for you.
        </h2>
        <div className="text-sm text-[#0077B5] font-medium bg-[#E8F4FB] inline-block px-3 py-1 rounded mb-6 shadow-sm">
          Overall Progress: <strong>20%</strong>
        </div>

        <div className="space-y-4">
          {courses.map((course, index) => (
            <Card
              key={index}
              className={`transition-all shadow-sm border ${
                course.status === "in-progress" ? "border-[#0077B5] bg-[#E8F4FB]" : "bg-white"
              }`}
            >
              <CardContent className="p-5">
                <div className="flex justify-between items-center">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">Estimated time left: {course.timeLeft}</p>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0077B5] transition-all duration-300"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{course.progress}% Completed</p>
                  </div>
                  <div className="ml-4">
                    <Button
                      className="mt-3 bg-[#0077B5] text-white px-4 py-2 rounded-full hover:bg-[#005f93]"
                      onClick={course.onClick}
                    >
                      {course.status === "in-progress" ? "Continue" : "Start"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  

  const SQLCourseScreen = () => (
    <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-lg shadow-md space-y-6 overflow-y-auto max-h-[calc(100vh-120px)]">
      <h2 className="text-xl sm:text-2xl font-semibold text-[#0077B5] text-center">Course – SQL for Data Analysts</h2>
      <div className="w-full aspect-video bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
        <PlayIcon className="w-12 h-12" />
      </div>

      <ul className="space-y-3">
        {[
          { title: "Introduction to SQL", status: "done" },
          { title: "Filtering and Sorting", status: "done" },
          { title: "Joins and Subqueries", status: "in-progress" },
          { title: "Aggregations and Grouping", status: "todo" },
          { title: "Advanced SQL Topics", status: "todo" }
        ].map((lesson, index) => (
          <li key={index} className="flex items-center justify-between p-3 border rounded-md shadow-sm bg-white">
            <span className="text-sm font-medium text-gray-700">{lesson.title}</span>
            {lesson.status === "done" && <CheckCircleIcon className="w-5 h-5 text-green-500" />}
            {lesson.status === "in-progress" && <PlayIcon className="w-5 h-5 text-yellow-500 animate-pulse" />}
            {lesson.status === "todo" && <ClockIcon className="w-5 h-5 text-gray-400" />}
          </li>
        ))}
      </ul>

      <div className="text-center mt-6">
        <Button className="bg-[#0077B5] hover:bg-[#005f93] text-white px-6 py-2 rounded-full" onClick={() => {
          unlockStage("mock-interview");
          setScreen("mock-interview");
        }}>Let's Practice</Button>
      </div>
    </div>
  );

  const MockInterviewScreen = () => (
    <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-lg shadow-md space-y-6 overflow-y-auto max-h-[calc(100vh-120px)]">
      <h2 className="text-xl sm:text-2xl font-semibold text-[#0077B5] text-center">
        AI Interview Simulator – Practice Makes Perfect
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col items-center space-y-2 border rounded-lg p-4 bg-gray-100 shadow-sm">
          <User2Icon className="w-16 h-16 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">You</span>
        </div>
        <div className="flex flex-col items-center space-y-2 border rounded-lg p-4 bg-gray-100 shadow-sm">
          <UserCircleIcon className="w-16 h-16 text-[#0077B5]" />
          <span className="text-sm font-medium text-gray-700">AI Interviewer</span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">Fluency: 85%</p>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#0077B5] transition-all duration-300" style={{ width: '85%' }}></div>
          </div>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">Confidence: 78%</p>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#0077B5] transition-all duration-300" style={{ width: '78%' }}></div>
          </div>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">Use of Keywords: 91%</p>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#0077B5] transition-all duration-300" style={{ width: '91%' }}></div>
          </div>
        </div>
      </div>

      <div className="bg-[#E8F4FB] border-l-4 border-[#0077B5] p-4 rounded shadow-sm text-gray-800">
        <strong>Great job!</strong> You clearly explained your last project. Try pausing less.
      </div>

      <div className="flex justify-center gap-4">
        <Button className="bg-[#0077B5] hover:bg-[#005f93] text-white px-6 py-2 rounded-full">Try Again</Button>
        <Button className="bg-white border border-[#0077B5] text-[#0077B5] px-6 py-2 rounded-full hover:bg-[#E8F4FB]">View Full Report</Button>
      </div>
    </div>
  );

  const renderScreen = () => {
    switch (screen) {
      case "welcome":
        return <WelcomeScreen onStart={() => setScreen("profiling")} />;
      case "profiling":
        return <ProfilingScreen />;
      case "results":
        return <ResultScreen />;
      case "learning-path":
        return <LearningPathScreen />;
      case "sql-course":
        return <SQLCourseScreen />;
      case "mock-interview":
        return <MockInterviewScreen />;
      default:
        return <WelcomeScreen onStart={() => setScreen("profiling")} />;
    }
  };

  return <ContentWrapper>{renderScreen()}</ContentWrapper>;
}
