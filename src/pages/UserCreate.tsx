import { Form } from "semantic-ui-react";

export default function UserCreate() {
  return (
    <>
      <Form>
        <Form.Input label="Фамилия" placeholder="Введите фамилию" />
        <Form.Input label="Имя" placeholder="Введите имя" />
        <Form.Input label="Отчество" placeholder="Введите отчество" />
        <Form.Button primary>Создать</Form.Button>
      </Form>
    </>
  );
}
