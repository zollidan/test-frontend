import { CardGroup } from "semantic-ui-react";

export default function Dashboard() {
  const items = [
    {
      header: "Пользователи",
      description: "Количество зарегистрированных пользователей на платформе.",
      meta: "1500",
    },
    {
      header: "Project Report - May",
      description:
        "Bring to the table win-win survival strategies to ensure proactive domination.",
      meta: "ROI: 34%",
    },
    {
      header: "Project Report - June",
      description:
        "Capitalise on low hanging fruit to identify a ballpark value added activity to beta test.",
      meta: "ROI: 27%",
    },
  ];
  return (
    <div style={{ padding: "20px" }}>
      <h1>Панель управления (Dashboard)</h1>
      <p>Здесь будет отображаться статистика и аналитика по пользователям.</p>
      <CardGroup items={items} />
    </div>
  );
}
