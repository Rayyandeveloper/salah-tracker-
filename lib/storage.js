const KEY = "namaz-tracker-data";

export const getData = () => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const saveData = (data) => {
  localStorage.setItem(KEY, JSON.stringify(data));
};

export const addOrUpdateDay = (day) => {
  const data = getData();

  const index = data.findIndex((d) => d.date === day.date);

  if (index !== -1) {
    data[index] = day;
  } else {
    data.push(day);
  }

  saveData(data);
  return data;
};