import { useNavigate } from "react-router";
import { Button, Dropdown, Modal, Pagination, Table } from "semantic-ui-react";
import { users } from "../data/users";
import UserSearch from "../components/UserSearch";
import { useState } from "react";

const allColumns = [
  { key: "fullName", label: "ФИО" },
  { key: "birthDate", label: "Дата рождения" },
  { key: "gender", label: "Пол" },
  { key: "email", label: "Email" },
  { key: "phoneNumber", label: "Телефон" },
  { key: "inn", label: "ИНН" },
  { key: "snils", label: "СНИЛС" },
  { key: "address", label: "Адрес" },
  { key: "isActive", label: "Статус" },
  { key: "registrationDate", label: "Дата регистрации" },
];

export default function Users() {
  const navigate = useNavigate();
  const [visibleColumns, setVisibleColumns] = useState(
    allColumns.map((col) => col.key),
  );

  return (
    <>
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <UserSearch users={users} />

          <Modal
            trigger={<Button>Изменить видимость колонок</Button>}
            header="Изменить видимость колонок"
            content={
              <Dropdown
                text="Колонки"
                multiple
                selection
                options={allColumns.map((col) => ({
                  key: col.key,
                  value: col.key,
                  text: col.label,
                }))}
                value={visibleColumns}
                onChange={(e, data) => setVisibleColumns(data.value)}
              />
            }
            actions={[{ key: "done", content: "Готово", positive: true }]}
          />
        </div>
        <Button
          primary
          onClick={() => navigate("/users/new")}
          style={{ marginLeft: "auto" }}
        >
          Добавить пользователя
        </Button>
      </div>
      <Table celled selectable>
        <Table.Header>
          <Table.Row>
            {allColumns
              .filter((col) => visibleColumns.includes(col.key))
              .map((col) => (
                <Table.HeaderCell key={col.key}>{col.label}</Table.HeaderCell>
              ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {users.map((user) => (
            <Table.Row
              key={user.id}
              onClick={() => navigate(`/users/${user.id}`)}
              style={{ cursor: "pointer" }}
            >
              {visibleColumns.includes("fullName") && (
                <Table.Cell>
                  {[user.lastName, user.firstName, user.middleName]
                    .filter(Boolean)
                    .join(" ")}
                </Table.Cell>
              )}

              {visibleColumns.includes("birthDate") && (
                <Table.Cell>{user.birthDate}</Table.Cell>
              )}

              {visibleColumns.includes("gender") && (
                <Table.Cell>
                  {user.gender === "male" ? "Мужской" : "Женский"}
                </Table.Cell>
              )}

              {visibleColumns.includes("email") && (
                <Table.Cell>{user.email}</Table.Cell>
              )}

              {visibleColumns.includes("phoneNumber") && (
                <Table.Cell>{user.phoneNumber}</Table.Cell>
              )}

              {visibleColumns.includes("inn") && (
                <Table.Cell>{user.inn}</Table.Cell>
              )}

              {visibleColumns.includes("snils") && (
                <Table.Cell>{user.snils}</Table.Cell>
              )}

              {visibleColumns.includes("address") && (
                <Table.Cell>
                  {[
                    user.address.city,
                    user.address.street,
                    user.address.house,
                    user.address.apartment,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                </Table.Cell>
              )}

              {visibleColumns.includes("isActive") && (
                <Table.Cell style={{ color: user.isActive ? "green" : "red" }}>
                  {user.isActive ? "Активен" : "Неактивен"}
                </Table.Cell>
              )}

              {visibleColumns.includes("registrationDate") && (
                <Table.Cell>{user.registrationDate}</Table.Cell>
              )}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Pagination totalPages={10} activePage={1} onPageChange={() => {}} />
        <span>Всего пользователей: {users.length}</span>
      </div>
    </>
  );
}
