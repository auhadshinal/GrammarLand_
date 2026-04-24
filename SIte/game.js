// Game Logic for GrammarLand

function loadProgress() {
  const saved = localStorage.getItem('grammarlandProgress');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      return parsed && parsed.topics !== undefined ? parsed : { topics: {} };
    } catch(e) {
      return { topics: {} };
    }
  }
  return { topics: {} };
}

function saveProgress(data) {
  localStorage.setItem('grammarlandProgress', JSON.stringify(data));
}

function getTopicPoints(topicId) {
  const progress = loadProgress();
  if (progress.topics && progress.topics[topicId]) {
    return progress.topics[topicId].points || 0;
  }
  return 0;
}

function addPoints(topicId, amount) {
  const progress = loadProgress();
  if (!progress.topics[topicId]) {
    progress.topics[topicId] = { subtopics: {}, completed: [], sections: {}, points: 0 };
  }
  const currentPoints = progress.topics[topicId].points || 0;
  progress.topics[topicId].points = currentPoints + amount;
  saveProgress(progress);
  updatePointsDisplay(topicId);
}

function updatePointsDisplay(topicId) {
  const points = getTopicPoints(topicId);
  document.querySelectorAll('#pointsDisplay, .lesson-points').forEach(el => {
    if (el) el.textContent = points;
  });
}

function completeSubtopic(topicId, subtopicId, score) {
  const progress = loadProgress();
  if (!progress.topics[topicId]) {
    progress.topics[topicId] = { subtopics: {}, completed: [], sections: {}, points: 0 };
  }
  if (!progress.topics[topicId].completed.includes(subtopicId)) {
    progress.topics[topicId].completed.push(subtopicId);
  }
  progress.topics[topicId].subtopics[subtopicId] = { score: score, completed: true };
  saveProgress(progress);
}

function addSticker(sticker) {
  const progress = loadProgress();
  if (!progress.stickers) progress.stickers = [];
  if (!progress.stickers.includes(sticker)) {
    progress.stickers.push(sticker);
    saveProgress(progress);
    return true;
  }
  return false;
}

function updateTopicProgress(topicId, sectionsCompleted, totalSections) {
  const progress = loadProgress();
  if (!progress.topics[topicId]) {
    progress.topics[topicId] = { subtopics: {}, completed: [], sections: {}, points: 0 };
  }
  progress.topics[topicId].currentSections = sectionsCompleted;
  progress.topics[topicId].sections[sectionsCompleted] = totalSections;
  saveProgress(progress);
}
