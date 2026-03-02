import type { VoteType } from "../../types/votes";
import css from "./Feedback.module.css";

interface FeedbackProps {
  votes: Record<VoteType, number>;
  total: number;
  positive: number;
}

export default function Feedback({ votes, total, positive }: FeedbackProps) {
  return (
    <div className={css.container}>
      <p className={css.stat}>
        Good <strong>{votes.good}</strong>
      </p>
      <p className={css.stat}>
        Neutral <strong>{votes.neutral}</strong>
      </p>
      <p className={css.stat}>
        Bad <strong>{votes.bad}</strong>
      </p>
      <p className={css.stat}>
        Total <strong>{total}</strong>
      </p>
      <p className={css.stat}>
        Positive <strong>{positive}%</strong>
      </p>
    </div>
  );
}
