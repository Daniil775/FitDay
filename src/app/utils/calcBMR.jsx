export function calcBmr(data) {
  const {age, height, weight, gender } = data;

  if (gender == 'Male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  }

  if (gender == 'Female') {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}