import css from "./Description.module.css";

interface DescriptionProps {
  title: string;
  text: string;
}

export default function Description({ title, text }: DescriptionProps) {
  return (
    <div className={css.container}>
      <h1 className={css.title}>{title}</h1>
      <p className={css.description}>{text}</p>
    </div>
  );
}
