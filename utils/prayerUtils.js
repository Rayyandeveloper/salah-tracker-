export const getQazaPrayers = (data) => {
  const qaza = [];

  data.forEach((day) => {
    Object.keys(day).forEach((key) => {
      if (key !== "date" && day[key] === false) {
        qaza.push({
          date: day.date,
          prayer: key,
        });
      }
    });
  });

  return qaza;
};