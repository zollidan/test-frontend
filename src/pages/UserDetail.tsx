import { Button, Tab, Table } from "semantic-ui-react";
import { users } from "../data/users";
import { useParams } from "react-router";
import { type User } from "../types/user";

export default function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const user = users.find((u: User) => u.id === id);

  if (!user) {
    return <div>Пользователь не найден</div>;
  }

  const panes = [
    {
      menuItem: "Основное",
      render: () => (
        <Tab.Pane>
          <p>
            <b>ФИО:</b>{" "}
            {[user.lastName, user.firstName, user.middleName]
              .filter(Boolean)
              .join(" ")}
          </p>
          <p>
            <b>Дата рождения:</b> {user.birthDate}
          </p>
          <p>
            <b>Пол:</b> {user.gender === "male" ? "Мужской" : "Женский"}
          </p>
          <p>
            <b>Email:</b> {user.email}
          </p>
          <p>
            <b>Телефон:</b> {user.phoneNumber}
          </p>
          <p>
            <b>ИНН:</b> {user.inn}
          </p>
          <p>
            <b>СНИЛС:</b> {user.snils}
          </p>
          <p>
            <b>Адрес:</b>{" "}
            {[
              user.address.city,
              user.address.street,
              user.address.house,
              user.address.apartment,
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
          <p>
            <b>Статус:</b> {user.isActive ? "Активен" : "Неактивен"}
          </p>
          <p>
            <b>Дата регистрации:</b> {user.registrationDate}
          </p>
        </Tab.Pane>
      ),
    },
    {
      menuItem: "Семья",
      render: () => (
        <Tab.Pane>
          {user.familyMembers.length === 0 ? (
            <p>Нет данных</p>
          ) : (
            <Table celled>
              <Table.Header>
                <Table.Row>
                  <Table.HeaderCell>ФИО</Table.HeaderCell>
                  <Table.HeaderCell>Родство</Table.HeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {user.familyMembers.map((m) => (
                  <Table.Row key={m.id}>
                    <Table.Cell>{m.fullName}</Table.Cell>
                    <Table.Cell>
                      {m.relation === "spouse"
                        ? "Супруг(а)"
                        : m.relation === "child"
                          ? "Ребёнок"
                          : "Родитель"}
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          )}
        </Tab.Pane>
      ),
    },
    {
      menuItem: "Образование",
      render: () => (
        <Tab.Pane>
          {user.education.length === 0 ? (
            <p>Нет данных</p>
          ) : (
            <Table celled>
              <Table.Header>
                <Table.Row>
                  <Table.HeaderCell>Учреждение</Table.HeaderCell>
                  <Table.HeaderCell>Степень</Table.HeaderCell>
                  <Table.HeaderCell>Год окончания</Table.HeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {user.education.map((e, i) => (
                  <Table.Row key={i}>
                    <Table.Cell>{e.institution}</Table.Cell>
                    <Table.Cell>
                      {e.degree === "Bachelor's"
                        ? "Бакалавр"
                        : e.degree === "Master's"
                          ? "Магистр"
                          : "Доктор наук"}
                    </Table.Cell>
                    <Table.Cell>{e.graduationYear}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          )}
        </Tab.Pane>
      ),
    },
    {
      menuItem: "Занятость",
      render: () => (
        <Tab.Pane>
          {user.employment.length === 0 ? (
            <p>Нет данных</p>
          ) : (
            <Table celled>
              <Table.Header>
                <Table.Row>
                  <Table.HeaderCell>Компания</Table.HeaderCell>
                  <Table.HeaderCell>Должность</Table.HeaderCell>
                  <Table.HeaderCell>Дата начала</Table.HeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {user.employment.map((e, i) => (
                  <Table.Row key={i}>
                    <Table.Cell>{e.company}</Table.Cell>
                    <Table.Cell>{e.position}</Table.Cell>
                    <Table.Cell>{e.startDate}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          )}
        </Tab.Pane>
      ),
    },
  ];

  return <Tab panes={panes} />;
}
