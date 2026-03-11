const meetings1 = [
  { start: "09:00", end: "09:30" },
  { start: "10:00", end: "11:00" },
];

const meetings2 = [
  { start: "09:00", end: "10:00" },
  { start: "09:45", end: "10:15" },
];

const meetings3 = [
  { start: "13:00", end: "13:30" },
  { start: "13:30", end: "14:00" },
];
// Énoncé
// Écris hasConflict(meetings) qui retourne :

// true s’il y a au moins un conflit (deux créneaux qui se chevauchent)

// false sinon

// Règles

// Une réunion est un objet {start, end} au format “HH:MM”

// Deux créneaux se chevauchent si startA < endB ET startB < endA

// Si une réunion se termine exactement quand une autre commence (13:30 et 13:30), ce n’est pas un conflit

// Indice : tu peux convertir “HH:MM” en minutes.

function toMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function hasConflict(meetings) {
  const end0 = toMinutes(meetings[0].end);
  const start1 = toMinutes(meetings[1].start);

  return start1 < end0;
}

console.log(hasConflict(meetings1));
console.log(hasConflict(meetings2));
console.log(hasConflict(meetings3));
