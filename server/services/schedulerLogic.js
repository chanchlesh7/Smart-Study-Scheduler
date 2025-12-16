
const generatePlan = (availableHours, subjectsWithDates) => {
  const today = new Date();
  const studyPlan = [];

  // Convert dates and sort
  subjectsWithDates.forEach(subject => {
    subject.examDate = new Date(subject.examDate);
    subject.remainingDays = Math.ceil((subject.examDate - today) / (1000 * 60 * 60 * 24));
  });

  // Sort by exam date
  subjectsWithDates.sort((a, b) => a.examDate - b.examDate);

  const lastExamDate = subjectsWithDates[subjectsWithDates.length - 1].examDate;

  // Create plan from today till last exam date
  for (let d = new Date(today); d <= lastExamDate; d.setDate(d.getDate() + 1)) {
    // const dateStr = d.toISOString().split('T')[0];
    // let remainingHours = availableHours;
    // const dayPlan = [];

    // for (const subject of subjectsWithDates) {
    //   if (d < subject.examDate) {
    //     const hours = Number((remainingHours * (1 / subject.remainingDays)).toFixed(2));
    //     remainingHours -= hours;
    //     dayPlan.push({ date: dateStr, subject: subject.name, hours });
    //   }
    // }

    // studyPlan.push(...dayPlan);
    const dateStr = d.toISOString().split('T')[0];
  const activeSubjects = subjectsWithDates.filter(subject => d < subject.examDate);

  const totalInverseDays = activeSubjects.reduce((sum, s) => sum + 1 / s.remainingDays, 0);

  const dayPlan = activeSubjects.map(subject => {
    const weight = (1 / subject.remainingDays) / totalInverseDays;
    const hours = Number((availableHours * weight).toFixed(2));
    return { date: dateStr, subject: subject.name, hours };
  });

  studyPlan.push(...dayPlan);
  }

  return studyPlan;
};

module.exports = generatePlan;
