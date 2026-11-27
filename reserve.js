// Opening hours: Tue–Sun, 11am–10pm. Last seating 9:00pm.
const OPEN_HOUR = 11;
const LAST_SEATING_HOUR = 21;
const CLOSED_DAY = 1; // Monday (Date#getDay)

function toISODate(date) {
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

function formatTime(hour, minute) {
  const suffix = hour >= 12 ? "pm" : "am";
  const h = hour % 12 || 12;
  return `${h}:${String(minute).padStart(2, "0")}${suffix}`;
}

function buildTimeOptions(select) {
  for (let hour = OPEN_HOUR; hour <= LAST_SEATING_HOUR; hour++) {
    [0, 30].forEach((minute) => {
      if (hour === LAST_SEATING_HOUR && minute > 0) return;
      const option = document.createElement("option");
      option.value = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      option.textContent = formatTime(hour, minute);
      select.appendChild(option);
    });
  }
}

function field(labelText, input) {
  const group = document.createElement("div");
  group.classList.add("form-group");
  const label = document.createElement("label");
  label.htmlFor = input.id;
  label.textContent = labelText;
  group.append(label, input);
  return group;
}

function makeInput(id, type, attrs = {}) {
  const input = document.createElement("input");
  input.id = id;
  input.name = id;
  input.type = type;
  input.required = true;
  Object.assign(input, attrs);
  return input;
}

function validate({ date, time }) {
  const chosen = new Date(`${date}T${time}`);
  if (Number.isNaN(chosen.getTime())) return "Please choose a valid date and time.";
  if (chosen.getDay() === CLOSED_DAY) return "We're closed on Mondays. Please pick another day.";
  if (chosen < new Date()) return "That time has already passed. Please choose a future time.";
  return null;
}

export default function loadReserve() {
  const content = document.getElementById("content");
  const container = document.createElement("div");
  container.classList.add("tab-content");

  const heading = document.createElement("h1");
  heading.textContent = "Reserve a Table";

  const card = document.createElement("div");
  card.classList.add("form-card");

  const form = document.createElement("form");

  const name = makeInput("res-name", "text", { autocomplete: "name", placeholder: "Jane Doe" });
  const email = makeInput("res-email", "email", { autocomplete: "email", placeholder: "jane@example.com" });

  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 60);
  const date = makeInput("res-date", "date", { min: toISODate(new Date()), max: toISODate(maxDate) });

  const time = document.createElement("select");
  time.id = "res-time";
  time.name = "res-time";
  time.required = true;
  buildTimeOptions(time);

  const party = document.createElement("select");
  party.id = "res-party";
  party.name = "res-party";
  for (let n = 1; n <= 8; n++) {
    const option = document.createElement("option");
    option.value = n;
    option.textContent = n === 1 ? "1 guest" : `${n} guests`;
    if (n === 2) option.selected = true;
    party.appendChild(option);
  }

  const error = document.createElement("p");
  error.classList.add("error");
  error.setAttribute("role", "alert");
  error.hidden = true;

  const submit = document.createElement("button");
  submit.type = "submit";
  submit.classList.add("submit-btn");
  submit.textContent = "Book Table";

  form.append(
    field("Name", name),
    field("Email", email),
    field("Date", date),
    field("Time", time),
    field("Party size", party),
    error,
    submit,
  );

  const note = document.createElement("p");
  note.textContent = "Parties larger than 8? Call us at (555) 234-5678.";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = validate({ date: date.value, time: time.value });
    if (message) {
      error.textContent = message;
      error.hidden = false;
      return;
    }
    error.hidden = true;

    const when = new Date(`${date.value}T${time.value}`);
    const dateLabel = when.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
    const timeLabel = time.options[time.selectedIndex].textContent;

    const confirmation = document.createElement("div");
    confirmation.classList.add("confirmation");
    const title = document.createElement("strong");
    title.textContent = `Thanks, ${name.value.trim()}! Your table is booked.`;
    const details = document.createElement("p");
    details.textContent = `${party.options[party.selectedIndex].textContent} on ${dateLabel} at ${timeLabel}. A confirmation will be sent to ${email.value.trim()}.`;
    confirmation.append(title, details);

    card.replaceChildren(confirmation);
  });

  card.append(form, note);
  container.append(heading, card);
  content.appendChild(container);
}
