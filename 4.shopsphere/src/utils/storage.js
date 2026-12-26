export const getData = (key, fallback = []) => {
    const data = localStorage.getItem(key);

    if (!data) return fallback;

    try {
        return JSON.parse(data);
    } catch {
        return fallback;
    }
};

export const saveData = (key, data) => {
    localStorage.setItem(
        key,
        JSON.stringify(data)
    );
};