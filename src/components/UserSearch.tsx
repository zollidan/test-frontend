import _ from "lodash";
import { useCallback, useEffect, useReducer, useRef } from "react";
import { Search } from "semantic-ui-react";
import { useNavigate } from "react-router";
import type { User } from "../types/user";

type Props = {
  users: User[];
};

type State = {
  loading: boolean;
  results: any[];
  value: string;
};

type Action =
  | { type: "CLEAN_QUERY" }
  | { type: "START_SEARCH"; query: string }
  | { type: "FINISH_SEARCH"; results: any[] }
  | { type: "UPDATE_SELECTION"; selection: string };

const initialState: State = {
  loading: false,
  results: [],
  value: "",
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "CLEAN_QUERY":
      return initialState;
    case "START_SEARCH":
      return { ...state, loading: true, value: action.query };
    case "FINISH_SEARCH":
      return { ...state, loading: false, results: action.results };
    case "UPDATE_SELECTION":
      return { ...state, value: action.selection };
    default:
      return state;
  }
}

export default function UserSearch({ users }: Props) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { loading, results, value } = state;

  const navigate = useNavigate();
  const timeoutRef = useRef<any>(null);

  const handleSearchChange = useCallback(
    (e: any, data: any) => {
      clearTimeout(timeoutRef.current);
      dispatch({ type: "START_SEARCH", query: data.value });

      timeoutRef.current = setTimeout(() => {
        if (data.value.length === 0) {
          dispatch({ type: "CLEAN_QUERY" });
          return;
        }

        const re = new RegExp(_.escapeRegExp(data.value), "i");

        const filtered = users
          .map((user) => {
            const fullName = `${user.lastName} ${user.firstName}`;

            return {
              title: fullName,
              description: user.email,
              id: user.id,
              searchText: `${fullName} ${user.email}`.toLowerCase(),
            };
          })
          .filter((item) => re.test(item.searchText));

        dispatch({
          type: "FINISH_SEARCH",
          results: filtered,
        });
      }, 300);
    },
    [users],
  );

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <Search
      loading={loading}
      placeholder="Поиск..."
      onSearchChange={handleSearchChange}
      results={results}
      value={value}
      onResultSelect={(e, data: any) => {
        navigate(`/users/${data.result.id}`);
      }}
    />
  );
}
