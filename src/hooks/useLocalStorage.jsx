/*
====================================================
useLocalStorage.js
----------------------------------------------------
Purpose:
Store data inside browser storage.

Concepts:
✔ Custom Hooks
✔ localStorage
✔ useEffect
====================================================
*/

import { useEffect } from "react";

function useLocalStorage(
  key,
  value
) {
  useEffect(() => {
    localStorage.setItem(
      key,
      JSON.stringify(value)
    );
  }, [key, value]);
}

export default useLocalStorage;