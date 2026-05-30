import defaultUsers from "../data/users.json";

const wait = () =>
  new Promise((resolve) =>
    setTimeout(resolve, 500)
  );

// GET LOCAL USERS
const getLocalUsers = () => {
  return (
    JSON.parse(
      localStorage.getItem("users")
    ) || []
  );
};

// SAVE LOCAL USERS
const saveLocalUsers = (users) => {
  localStorage.setItem(
    "users",
    JSON.stringify(users)
  );
};

// LOGIN
export const loginUser = async (
  credentials
) => {

  await wait();

  const localUsers =
    getLocalUsers();

  // MERGE DB USERS + REGISTERED USERS
  const allUsers = [

    ...defaultUsers,

    ...localUsers,

  ];

  const user =
    allUsers.find(
      (item) =>

        item.email ===
          credentials.email &&

        item.password ===
          credentials.password
    );

  if (!user) {

    throw new Error(
      "Invalid email or password"
    );

  }

  return {

    token:
      "fake-jwt-token",

    userId:
      user.id,

    fullName:
      user.name,

    email:
      user.email,

    role:
      user.role,

  };

};

// REGISTER
export const registerUser = async (
  userData
) => {

  await wait();

  const localUsers =
    getLocalUsers();

  const allUsers = [

    ...defaultUsers,

    ...localUsers,

  ];

  // CHECK EXISTING USER
  const exists =
    allUsers.find(
      (item) =>
        item.email ===
        userData.email
    );

  if (exists) {

    throw new Error(
      "User already exists"
    );

  }

  const newUser = {

    id:
      Date.now(),

    name:
      userData.fullName,

    email:
      userData.email,

    password:
      userData.password,

    role:
      userData.role,

  };

  // SAVE ONLY NEW USERS TO LOCAL STORAGE
  localUsers.push(
    newUser
  );

  saveLocalUsers(
    localUsers
  );

  return {

    token:
      "fake-jwt-token",

    userId:
      newUser.id,

    fullName:
      newUser.name,

    email:
      newUser.email,

    role:
      newUser.role,

  };

};