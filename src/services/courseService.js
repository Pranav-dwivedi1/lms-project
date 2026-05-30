import courses from "../data/courses.json";

const wait = () => new Promise((resolve) => setTimeout(resolve, 250));

const normalizeCourse = (course) => ({
  ...course,
  totalStudents: course.students ?? course.totalStudents ?? 0,
});

export const getAllCourses = async () => {
  await wait();
  return courses.map(normalizeCourse);
};

export const getFeaturedCourses = async () => {
  await wait();
  return courses.filter((course) => course.featured).map(normalizeCourse);
};

export const getCourseById = async (id) => {
  await wait();
  const course = courses.find(
    (item) => item.id === id || String(item.id) === String(id),
  );
  return course ? normalizeCourse(course) : null;
};

export const getRecommendedCourses = async () => {
  await wait();
  return courses.filter((course) => course.rating >= 4.7).map(normalizeCourse);
};

export const createCourse = async (courseData) => {
  await wait();
  return { ...courseData, id: Date.now(), totalStudents: 0 };
};

export const updateCourse = async (id, courseData) => {
  await wait();
  return { ...courseData, id };
};

export const deleteCourse = async () => {
  await wait();
  return null;
};
