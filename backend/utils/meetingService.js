function generateMeetingLink(appointmentId) {
  return `https://meet.google.com/docmate-${String(appointmentId).slice(-8)}`;
}

module.exports = { generateMeetingLink };
