import type { VoteType } from "../../types/votes";
import css from "./Options.module.css";

interface OptionsProps {
  onVote: (type: VoteType) => void;
  total: number;
  onReset: () => void;
}

export default function Options({ onVote, total, onReset }: OptionsProps) {
  return (
    <div className={css.container}>
      <button className={css.button} onClick={() => onVote("good")}>
        Good
      </button>
      <button className={css.button} onClick={() => onVote("neutral")}>
        Neutral
      </button>
      <button className={css.button} onClick={() => onVote("bad")}>
        Bad
      </button>

      {total > 0 && (
        <button className={`${css.button} ${css.reset}`} onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}
