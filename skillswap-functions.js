function filterSkillsByCategory(skills, category) {
  if (!Array.isArray(skills)) {
    return [];
  }

  const normalizedCategory = String(category || '').trim().toLowerCase();

  if (!normalizedCategory || normalizedCategory === 'all') {
    return [...skills];
  }

  if (normalizedCategory === 'free') {
    return skills.filter((skill) => skill.price === 0);
  }

  return skills.filter((skill) => {
    const skillCategory = String(skill.category || '').trim().toLowerCase();
    return skillCategory === normalizedCategory;
  });
}

function calculateTotalCosts(hourlyRate, hours) {
  const rate = Number(hourlyRate);
  const duration = Number(hours);

  if (!Number.isFinite(rate) || !Number.isFinite(duration) || rate < 0 || duration < 0) {
    return 0;
  }

  return Number((rate * duration).toFixed(2));
}

function matchSkillsToUser(userNeeds, skills) {
  if (!userNeeds || !Array.isArray(skills)) {
    return [];
  }

  const preferredCategory = String(userNeeds.category || '').trim().toLowerCase();
  const maxPrice = Number(userNeeds.maxPrice ?? Infinity);

  if (!preferredCategory) {
    return [];
  }

  return skills.filter((skill) => {
    const skillCategory = String(skill.category || '').trim().toLowerCase();
    const price = skill.price;

    return skillCategory === preferredCategory && Number.isFinite(price) && price >= 0 && price <= maxPrice;
  });
}

if (typeof module !== 'undefined') {
  module.exports = {
    filterSkillsByCategory,
    calculateTotalCosts,
    matchSkillsToUser,
  };
}
