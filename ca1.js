document.getElementById('ageForm').addEventListener('submit', function (e) {
  e.preventDefault(); // Prevent form submission

  const dobInput = document.getElementById('dob').value;
  const resultDiv = document.getElementById('result');

  // Input validation
  if (!dobInput) {
    resultDiv.textContent = "Please enter a valid date of birth.";
    return;
  }

  const dob = new Date(dobInput);
  const today = new Date();

  if (dob > today) {
    resultDiv.textContent = "Date of birth cannot be in the future";
    return;
  }

  // Extract individual components
  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  // Adjust if the current month/day is less than birth month/day
  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0); // Last day of previous month
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  resultDiv.textContent = `You are ${years} years, ${months} months, and ${days} days old.`;
});
