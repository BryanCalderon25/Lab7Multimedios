import { courseData } from '../data/course-data.js';

export const CourseService = {
  getCourse() {
    return courseData;
  },
  getPhases() {
    return courseData.phases;
  },
  getAllTopics() {
    return courseData.phases.flatMap(p => p.topics);
  },
  getTopicById(id) {
    return this.getAllTopics().find(t => t.id === id);
  },
  getPhaseByTopicId(topicId) {
    return courseData.phases.find(p => p.topics.some(t => t.id === topicId));
  },
  getTopicIndex(topicId) {
    const all = this.getAllTopics();
    return all.findIndex(t => t.id === topicId);
  },
};
