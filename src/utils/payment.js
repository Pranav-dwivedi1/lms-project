export const handleCoursePayment = (
  course
) => {

  // CHECK RAZORPAY
  if (!window.Razorpay) {

    alert(
      "Razorpay SDK not loaded"
    );

    return;

  }

  // GET USER
  const loggedInUser =

    JSON.parse(

      localStorage.getItem(
        "loggedInUser"
      )

    );

  // USER NOT FOUND
  if (!loggedInUser) {

    alert(
      "Please login first"
    );

    return;

  }

  // SAVE ENROLLMENT
  const saveEnrollment = (
    user,
    course
  ) => {

    // SAFE PRICES
    const offerPrice =

      course?.offerPrice ??

      course?.price ??

      0;

    const originalPrice =

      course?.originalPrice ??

      offerPrice;

    // GET STUDENTS
    let students =

      JSON.parse(

        localStorage.getItem(
          "students"
        )

      ) || [];

    // FIND CURRENT STUDENT
    let studentIndex =

      students.findIndex(
        (student) =>

          student.email ===
          user.email
      );

    // CREATE STUDENT
    if (
      studentIndex === -1
    ) {

      students.push({

        id:
          user.id,

        name:
          user.name,

        email:
          user.email,

        phone: "",

        progress: 0,

        enrolledCourses: [],

      });

      studentIndex =
        students.length - 1;

    }

    // GET COURSES
    const enrolledCourses =

      students[
        studentIndex
      ].enrolledCourses || [];

    // CHECK COURSE EXISTS
    const alreadyExists =

      enrolledCourses.find(
        (item) =>

          item.id ===
          course.id
      );

    // SAVE COURSE
    if (!alreadyExists) {

      // EXPIRY
      const expiryDate =
        new Date();

      expiryDate.setMonth(
        expiryDate.getMonth() + 6
      );

      // PUSH COURSE
      enrolledCourses.push({

        id:
          course.id,

        title:
          course.title,

        thumbnail:
          course.thumbnail,

        description:
          course.description,

        category:
          course.category,

        level:
          course.level,

        duration:
          course.duration,

        rating:
          course.rating,

        students:
          course.students,

        price:
          course.price,

        originalPrice,

        offerPrice,

        enrolledAt:
          new Date(),

        expiresAt:
          expiryDate,

        progress: 0,

      });

      // UPDATE STUDENT
      students[
        studentIndex
      ].enrolledCourses =
        enrolledCourses;

    }

    // SAVE STUDENTS
    localStorage.setItem(

      "students",

      JSON.stringify(
        students
      )

    );

    // UPDATE LOGGED USER
    const updatedUser = {

      ...user,

      enrolledCourses,

    };

    localStorage.setItem(

      "loggedInUser",

      JSON.stringify(
        updatedUser
      )

    );

  };

  // PRICE
  const offerPrice =

    course?.offerPrice ??

    course?.price ??

    0;

  // RAZORPAY OPTIONS
  const options = {

    key:
      "rzp_test_Su4Um3wNe26Wfc",

    amount:
      Number(
        offerPrice
      ) * 100,

    currency: "INR",

    name:
      "Course Nest LMS",

    description:
      course.title,

    image:
      course.thumbnail,

    handler: function (
      response
    ) {

      console.log(
        "Payment Success:",
        response
      );

      // SAVE
      saveEnrollment(
        loggedInUser,
        course
      );

      // SUCCESS
      alert(
        "Payment Successful"
      );

      // REDIRECT
      window.location.href =
        "/student/my-courses";

    },

    prefill: {

      name:

        loggedInUser.fullName ||

        loggedInUser.name ||

        "Student",

      email:
        loggedInUser.email,

    },

    theme: {

      color:
        "#6366f1",

    },

    modal: {

      ondismiss: function () {

        console.log(
          "Payment popup closed"
        );

      },

    },

  };

  // OPEN PAYMENT
  const razorpay =

    new window.Razorpay(
      options
    );

  razorpay.open();

};