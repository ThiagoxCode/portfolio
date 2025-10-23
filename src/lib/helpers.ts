function getCurrentTimeInColombia(): Date {
  return new Date();
}

function formatTimeForColombia(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: "America/Bogota",
  };

  let formattedTime = new Intl.DateTimeFormat("en-US", options).format(date);

  formattedTime += " COT";

  return formattedTime;
}

export { getCurrentTimeInColombia, formatTimeForColombia };
