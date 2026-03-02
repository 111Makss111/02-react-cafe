import { useState } from "react";
import css from "./App.module.css";
import type { VoteType } from "../../types/votes";
import Options from "../Options/Options";
import Feedback from "../Feedback/Feedback";
import Description from "../Description/Description";
import Notification from "../Notification/Notification";
export default function App() {
  const [votes, setVotes] = useState<Record<VoteType, number>>({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  const handleVote = (type: VoteType) => {
    setVotes((prev) => ({
      ...prev,
      [type]: prev[type] + 1,
    }));
  };

  const handleReset = () => {
    setVotes({ good: 0, neutral: 0, bad: 0 });
  };

  const total = votes.good + votes.neutral + votes.bad;
  const positive = total === 0 ? 0 : Math.round((votes.good / total) * 100);

  return (
    <div className={css.app}>
      <Description
        title="Sip Happens Café"
        text="Please rate our service by selecting one of the options below."
      />

      <Options onVote={handleVote} total={total} onReset={handleReset} />

      {total > 0 ? (
        <Feedback votes={votes} total={total} positive={positive} />
      ) : (
        <Notification message="No feedback yet" />
      )}
    </div>
  );
}
