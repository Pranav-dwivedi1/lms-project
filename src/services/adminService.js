import courses from "../data/courses.json";
import employees from "../data/employees.json";
import students from "../data/students.json";
import users from "../data/users.json";

const wait = () =>
  new Promise((resolve) =>
    setTimeout(resolve, 250)
  );

export const getAdminDashboard = async () => {

  await wait();

  // TOTAL ENROLLMENTS
  const totalEnrollments = students.reduce(
    (total, student) =>
      total +
      (student.enrolledCourses?.length || 0),
    0
  );

  // TOTAL REVENUE
  const revenue = students.reduce(
    (total, student) => {

      const studentRevenue =
        (student.enrolledCourses || []).reduce(
          (sum, courseId) => {

            const course = courses.find(
              (c) => c.id === courseId
            );

            return sum + (course?.price || 0);

          },
          0
        );

      return total + studentRevenue;

    },
    0
  );

  // POPULAR COURSES
  const popularCourses = courses.map(
    (course) => {

      const enrolledStudents =
        students.filter((student) =>
          (student.enrolledCourses || [])
            .includes(course.id)
        ).length;

      return {
        id: course.id,
        title: course.title,
        students: enrolledStudents,
      };

    }
  );

  // RECENT ACTIVITIES
  const activities = students
    .slice(0, 5)
    .map((student, index) => ({
      id: index + 1,
      text: `${student.name} enrolled in ${
        student.enrolledCourses?.length || 0
      } courses`,
    }));

  // REVENUE DATA
  const revenueData = courses.map(
    (course) => {

      const enrolledStudents =
        students.filter((student) =>
          (student.enrolledCourses || [])
            .includes(course.id)
        ).length;

      return {
        month: course.title.substring(0, 6),
        revenue:
          enrolledStudents *
          (course.price || 0),
      };

    }
  );

  return {

    totalCourses: courses.length,

    totalStudents: students.length,

    totalEmployees: employees.length,

    totalEnrollments,

    revenue,

    revenueData,

    activities,

    popularCourses,

  };
};

export const getAdminAnalytics = async () => {

  await wait();

  // TOTAL REVENUE
  const totalRevenue = students.reduce(
    (total, student) => {

      const studentRevenue =
        (student.enrolledCourses || []).reduce(
          (sum, courseId) => {

            const course = courses.find(
              (c) => c.id === courseId
            );

            return sum + (course?.price || 0);

          },
          0
        );

      return total + studentRevenue;

    },
    0
  );

  // ACTIVE STUDENTS
  const activeStudents = students.filter(
    (student) =>
      (student.enrolledCourses || [])
        .length > 0
  ).length;

  // AVERAGE COMPLETION
  const averageCompletion = Math.round(

    students.reduce(
      (total, student) =>
        total + (student.progress || 0),
      0
    ) / students.length

  );

  // MONTHLY ENROLLMENTS
  const monthlyEnrollments =
    courses.map((course) => {

      const enrolledStudents =
        students.filter((student) =>
          (student.enrolledCourses || [])
            .includes(course.id)
        ).length;

      return {
        name: course.title.substring(0, 8),
        students: enrolledStudents,
      };

    });

  // COURSE COMPLETION
  const courseCompletion =
    courses.map((course) => ({
      name: course.title.substring(0, 8),
      completion: course.progress || 0,
    }));

  // REVENUE TREND
  const revenueTrend =
    courses.map((course) => {

      const enrolledStudents =
        students.filter((student) =>
          (student.enrolledCourses || [])
            .includes(course.id)
        ).length;

      return {
        name: course.title.substring(0, 8),
        revenue:
          enrolledStudents *
          (course.price || 0),
      };

    });

  // CATEGORY DISTRIBUTION
  const categories = {};

  courses.forEach((course) => {

    if (categories[course.category]) {

      categories[course.category] += 1;

    } else {

      categories[course.category] = 1;

    }

  });

  const categoryDistribution =
    Object.entries(categories).map(
      ([name, value]) => ({
        name,
        value,
      })
    );

  // GROWTH RATE
  const growthRate = Math.round(
    (activeStudents /
      students.length) *
      100
  );

  return {

    summary: {
      totalRevenue,
      activeStudents,
      averageCompletion,
      totalCourses: courses.length,
      totalEmployees: employees.length,
      growthRate,
    },

    monthlyEnrollments,

    courseCompletion,

    revenueTrend,

    categoryDistribution,

  };
};

export const getAdminUsers = async () => {

  await wait();

  return users.map(
    ({ password, ...user }) => user
  );

};

export const getEmployees = async () => {

  await wait();

  return employees.map((employee) => ({
    id: employee.id,
    employeeName: employee.employeeName,
    designation: employee.designation,
    department: employee.department,
    email: employee.email,
    status: employee.status,
  }));

};

export const createEmployee = async (
  employeeData
) => {

  await wait();

  return {
    id: Date.now(),
    ...employeeData,
  };

};

export const updateEmployee = async (
  id,
  employeeData
) => {

  await wait();

  return {
    id,
    ...employeeData,
  };

};