import { Form } from "semantic-ui-react";
import type { UserFilters } from "../types/user";

type Props = {
  filters: UserFilters;
  onChange: (filters: UserFilters) => void;
  onReset: () => void;
  cities: string[];
};

export function UserFilter({ filters, onChange, onReset, cities }: Props) {
  const statusOptions = [
    { key: "active", value: "active", text: "Активен" },
    { key: "blocked", value: "blocked", text: "Неактивен" },
  ];

  const genderOptions = [
    { key: "male", value: "male", text: "Мужской" },
    { key: "female", value: "female", text: "Женский" },
  ];

  const cityOptions = cities.map((city) => ({
    key: city,
    value: city,
    text: city,
  }));

  return (
    <Form>
      <Form.Group widths="equal">
        <Form.Select
          placeholder="Статус"
          options={statusOptions}
          value={filters.status}
          onChange={(e, data) =>
            onChange({ ...filters, status: data.value as any })
          }
          clearable
        />

        <Form.Select
          placeholder="Пол"
          options={genderOptions}
          value={filters.gender}
          onChange={(e, data) =>
            onChange({ ...filters, gender: data.value as any })
          }
          clearable
        />

        <Form.Select
          placeholder="Город"
          options={cityOptions}
          value={filters.city}
          onChange={(e, data) =>
            onChange({ ...filters, city: data.value as string })
          }
          clearable
        />

        <Form.Button type="button" onClick={onReset}>
          Сброс
        </Form.Button>
      </Form.Group>
    </Form>
  );
}
