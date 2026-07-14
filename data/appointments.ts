export type Appointment = {
  id: string;
  patientName: string;
  doctorId: string;
  day: "today" | "tomorrow";
  time: string;
  status: "confirmed" | "cancelled";
};

export const appointments: Appointment[] = [
  {
    id: "appt-1",
    patientName: "You",
    doctorId: "dr-sarah-lin",
    day: "tomorrow",
    time: "11:00 AM",
    status: "confirmed",
  },
  {
    id: "appt-2",
    patientName: "You",
    doctorId: "dr-anna-kowalski",
    day: "today",
    time: "4:30 PM",
    status: "confirmed",
  },
  {
    id: "appt-3",
    patientName: "You",
    doctorId: "dr-james-whitfield",
    day: "tomorrow",
    time: "2:45 PM",
    status: "confirmed",
  },
];

export function getActiveAppointments(): Appointment[] {
  return appointments.filter((appt) => appt.status === "confirmed");
}
