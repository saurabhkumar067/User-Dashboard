import { useState, useCallback, useRef } from "react";
import { INITIAL_USERS } from "../constants";

export function useUserService() {
  const ref = useRef(INITIAL_USERS);
  const [users, setUsers] = useState(INITIAL_USERS);

  const addUser = useCallback((userData) => {
    const newUser = { id: Date.now(), ...userData };
    const next = [...ref.current, newUser];
    ref.current = next;
    setUsers(next);
    return newUser;
  }, []);

  return { users, addUser };
}
