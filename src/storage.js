export const storage = (type) => {
  const store = window[`${type}Storage`];
  const isSupported = typeof Storage === "function";

  return {
    isSupported,
    get value() {
      return { ...store };
    },
    set(key, value) {
      try {
        store.setItem(key, JSON.stringify(value));
      } catch (error) {
        if (error instanceof DOMException) {
          console.warn(error);
        }
      }
    },
    get(key) {
      try {
        return JSON.parse(store.getItem(key));
      } catch (error) {
        console.warn(error);
      }
    },
    remove(key) {
      store.removeItem(key);
    },
    empty() {
      store.clear();
    },
    onChange(key, fn) {
      window.addEventListener("storage", (e) => {
        if (key === e.key) {
          fn(e);
        }
      });
    },
  };
};
