const wait = () => new Promise((resolve) => setTimeout(resolve, 250));

export const enrollInCourse = async (enrollmentData) => {
  await wait();
  return {
    id: Date.now(),
    ...enrollmentData,
    enrollmentDate: new Date().toISOString().slice(0, 10),
    progress: 0,
    status: "ACTIVE"
  };
};

export const getStudentEnrollments = async () => {
  await wait();
  return [];
};

export const deleteEnrollment = async () => {
  await wait();
  return null;
};
