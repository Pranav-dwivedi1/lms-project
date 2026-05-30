import courses from "../data/courses.json";

import { STORAGE_KEYS } from "../utils/constants";

const wait = () =>
  new Promise((resolve) =>
    setTimeout(resolve, 250)
  );

// CURRENT USER
const getCurrentUser = () =>

  JSON.parse(

    localStorage.getItem(
      STORAGE_KEYS.AUTH_USER
    )

  );

// GET STUDENTS FROM LOCAL STORAGE
const getStoredStudents = () =>

  JSON.parse(
    localStorage.getItem(
      "students"
    )
  ) || [];

// NORMALIZE COURSE
const normalizeCourse = (
  course
) => ({

  ...course,

  totalStudents:
    course.students ??
    course.totalStudents ??
    0,

});

// GET ALL STUDENTS
export const getStudents =
  async () => {

    await wait();

    const students =
      getStoredStudents();

    return students.map(
      (student) => ({

        ...student,

        fullName:
          student.name,

        progress:
          student.progress ??
          0,

      })
    );

  };

// GET STUDENT BY ID
export const getStudentById =
  async (id) => {

    await wait();

    const students =
      getStoredStudents();

    const student =
      students.find(
        (item) =>
          String(item.id) ===
          String(id)
      );

    return student

      ? {

          ...student,

          fullName:
            student.name,

          progress:
            student.progress ??
            0,

        }

      : null;

  };

// GET STUDENT PROFILE
export const getStudentProfile =
  async () => {

    await wait();

    const user =
      getCurrentUser();

    const students =
      getStoredStudents();

    const student =
      students.find(
        (item) =>
          item.email ===
          user?.email
      );

    return {

      id:
        student?.id ||
        user?.id,

      userId:
        user?.id,

      fullName:
        student?.name ||
        user?.name,

      email:
        user?.email,

      phone:
        student?.phone || "",

      address:
        student?.address ||
        "Not added",

      profileImage:
        student?.profileImage ||
        "",

      progress:
        student?.progress ||
        0,

      enrolledCourses:
        await getStudentCourses(),

    };

  };

// UPDATE PROFILE
export const updateStudentProfile =
  async (
    id,
    profileData
  ) => {

    await wait();

    const students =
      getStoredStudents();

    const updatedStudents =
      students.map(
        (student) =>

          String(student.id) ===
          String(id)

            ? {
                ...student,
                ...profileData,
              }

            : student
      );

    localStorage.setItem(
      "students",
      JSON.stringify(
        updatedStudents
      )
    );

    return {
      id,
      ...profileData,
    };

  };

// GET STUDENT COURSES
export const getStudentCourses =
  async () => {

    await wait();

    const user =
      getCurrentUser();

    const students =
      getStoredStudents();

    const student =
      students.find(
        (item) =>
          item.email ===
          user?.email
      );

    // NO STUDENT
    if (!student) {

      return [];

    }

    // NO ENROLLED COURSES
    if (
      !student.enrolledCourses ||
      student.enrolledCourses
        .length === 0
    ) {

      return [];

    }

    // FILTER COURSES
    return courses

      .filter((course) =>

        student.enrolledCourses.some(
          (
            enrolledCourse
          ) =>

            enrolledCourse.id ===
            course.id
        )
      )

      .map((course) => {

        // GET ENROLLED DATA
        const enrolledData =

          student.enrolledCourses.find(
            (
              enrolledCourse
            ) =>

              enrolledCourse.id ===
              course.id
          );

        return {

          ...normalizeCourse(
            course
          ),

          purchasedAt:
            enrolledData?.purchasedAt,

          expiresAt:
            enrolledData?.expiresAt,

          progress:
            enrolledData?.progress ??
            0,

        };

      });

  };