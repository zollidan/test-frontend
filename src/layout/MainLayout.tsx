import { useState } from "react";
import { Link, Outlet } from "react-router";
import { Menu, Icon } from "semantic-ui-react";

export default function MainLayout() {
  const [openUsers, setOpenUsers] = useState(false);
  const [openRequests, setOpenRequests] = useState(false);

  return (
    <div style={{ display: "flex" }}>
      <Menu vertical style={{ width: 250, minHeight: "100vh" }}>
        <Menu.Item as={Link} to="/">
          <Icon name="dashboard" />
          Dashboard
        </Menu.Item>

        <Menu.Item onClick={() => setOpenUsers(!openUsers)}>
          <Icon name="users" />
          Граждане
          <Icon
            name={openUsers ? "angle up" : "angle down"}
            style={{ float: "right" }}
          />
        </Menu.Item>

        {openUsers && (
          <Menu.Menu>
            <Menu.Item as={Link} to="/users">
              Список
            </Menu.Item>
            <Menu.Item as={Link} to="/users/new">
              Добавить
            </Menu.Item>
          </Menu.Menu>
        )}

        <Menu.Item onClick={() => setOpenRequests(!openRequests)}>
          <Icon name="file alternate" />
          Заявки
          <Icon
            name={openRequests ? "angle up" : "angle down"}
            style={{ float: "right" }}
          />
        </Menu.Item>

        {openRequests && (
          <Menu.Menu>
            <Menu.Item as={Link} to="/requests">
              Все заявки
            </Menu.Item>
            <Menu.Item as={Link} to="/requests/create">
              Создать заявку
            </Menu.Item>
          </Menu.Menu>
        )}

        <Menu.Item as={Link} to="/reports">
          <Icon name="chart bar" />
          Отчёты
        </Menu.Item>
      </Menu>

      <div style={{ flex: 1, padding: 20 }}>
        <Outlet />
      </div>
    </div>
  );
}
