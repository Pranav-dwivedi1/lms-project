import {
  Briefcase,
  Edit,
  Plus,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import PageHeader from "../../components/ui/PageHeader";

import { getEmployees } from "../../services/adminService";

function ManageEmployees() {
  const [employees, setEmployees] =
    useState([]);

  const [search, setSearch] = useState("");

  const [selectedRole, setSelectedRole] =
    useState("All");

  const [showModal, setShowModal] =
    useState(false);

  const [editingEmployee, setEditingEmployee] =
    useState(null);

  const [formData, setFormData] =
    useState({
      employeeName: "",
      designation: "",
      department: "",
      email: "",
      status: "Active",
    });

  // LOAD EMPLOYEES
 useEffect(() => {
  const loadEmployees = async () => {
    try {
      // GET DATA FROM JSON
      const data = await getEmployees();

      // UPDATE STATE
      setEmployees(data);

      // SAVE TO LOCAL STORAGE
      localStorage.setItem(
        "employees",
        JSON.stringify(data)
      );
    } catch (error) {
      console.log(error);
    }
  };

  loadEmployees();
}, []);

  // SAVE
  useEffect(() => {
    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );
  }, [employees]);

  // SEARCH + FILTER
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        employee.employeeName
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        employee.designation
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesRole =
        selectedRole === "All" ||
        employee.department ===
          selectedRole;

      return (
        matchesSearch && matchesRole
      );
    });
  }, [employees, search, selectedRole]);

  // ADD MODAL
  const openAddModal = () => {
    setEditingEmployee(null);

    setFormData({
      employeeName: "",
      designation: "",
      department: "",
      email: "",
      status: "Active",
    });

    setShowModal(true);
  };

  // EDIT MODAL
  const openEditModal = (
    employee
  ) => {
    setEditingEmployee(employee);

    setFormData({
      employeeName:
        employee.employeeName,
      designation:
        employee.designation,
      department:
        employee.department,
      email: employee.email || "",
      status:
        employee.status || "Active",
    });

    setShowModal(true);
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // SAVE EMPLOYEE
  const handleSaveEmployee = () => {
    if (
      !formData.employeeName ||
      !formData.designation
    ) {
      return;
    }

    if (editingEmployee) {
      // UPDATE
      const updatedEmployees =
        employees.map((employee) =>
          employee.id ===
          editingEmployee.id
            ? {
                ...employee,
                ...formData,
              }
            : employee
        );

      setEmployees(updatedEmployees);
    } else {
      // ADD
      const newEmployee = {
        id: Date.now().toString(),
        ...formData,
      };

      setEmployees([
        newEmployee,
        ...employees,
      ]);
    }

    setShowModal(false);
  };

  // DELETE
  const handleDeleteEmployee = (
    id
  ) => {
    const confirmed =
      window.confirm(
        "Delete this employee?"
      );

    if (!confirmed) return;

    const updatedEmployees =
      employees.filter(
        (employee) =>
          employee.id !== id
      );

    setEmployees(updatedEmployees);
  };

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <PageHeader
        eyebrow="Employees"
        title="Manage Employees"
        description="Track instructors, mentors, and LMS staff members."
      />

      {/* TOP STATS */}
      <div className="grid gap-5 md:grid-cols-3">

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-slate-400">
                Total Employees
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                {employees.length}
              </h2>
            </div>

            <Users className="text-indigo-400" />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-slate-400">
                Active Staff
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                {
                  employees.filter(
                    (emp) =>
                      emp.status !==
                      "Inactive"
                  ).length
                }
              </h2>
            </div>

            <Briefcase className="text-green-400" />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-slate-400">
                Departments
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                4
              </h2>
            </div>

            <Users className="text-cyan-400" />
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="grid gap-4 lg:grid-cols-[1fr_220px_auto]">

        {/* SEARCH */}
        <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3">

          <Search className="text-slate-500" />

          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
          />
        </div>

        {/* FILTER */}
        <select
          value={selectedRole}
          onChange={(e) =>
            setSelectedRole(
              e.target.value
            )
          }
          className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none"
        >
          <option>All</option>
          <option>Development</option>
          <option>Design</option>
          <option>Marketing</option>
          <option>Support</option>
        </select>

        {/* ADD BUTTON */}
        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-2xl bg-indigo-500 px-5 py-3 font-semibold text-white transition-all hover:bg-indigo-600"
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {/* EMPLOYEE GRID */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

        {filteredEmployees.map(
          (employee) => (
            <div
              key={employee.id}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl transition-all hover:border-indigo-500"
            >

              {/* TOP */}
              <div className="flex items-start justify-between">

                <div>

                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500 text-2xl font-bold text-white">
                    {employee.employeeName?.charAt(
                      0
                    )}
                  </div>

                  <h2 className="mt-4 text-2xl font-bold text-white">
                    {
                      employee.employeeName
                    }
                  </h2>

                  <p className="mt-2 text-slate-400">
                    {
                      employee.designation
                    }
                  </p>
                </div>

                <span
                  className={`rounded-xl px-3 py-1 text-xs font-medium ${
                    employee.status ===
                    "Inactive"
                      ? "bg-red-500/20 text-red-400"
                      : "bg-green-500/20 text-green-400"
                  }`}
                >
                  {employee.status ||
                    "Active"}
                </span>
              </div>

              {/* INFO */}
              <div className="mt-6 space-y-3">

                <div className="flex items-center justify-between">

                  <p className="text-slate-500">
                    Department
                  </p>

                  <p className="text-white">
                    {
                      employee.department
                    }
                  </p>
                </div>

                <div className="flex items-center justify-between">

                  <p className="text-slate-500">
                    Email
                  </p>

                  <p className="text-white text-sm">
                    {employee.email ||
                      "Not Added"}
                  </p>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="mt-6 flex gap-3">

                <button
                  onClick={() =>
                    openEditModal(
                      employee
                    )
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-indigo-500 px-4 py-3 text-sm font-medium text-white transition-all hover:bg-indigo-600"
                >
                  <Edit size={16} />
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDeleteEmployee(
                      employee.id
                    )
                  }
                  className="flex items-center justify-center rounded-2xl bg-red-500 px-4 py-3 text-white transition-all hover:bg-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          )
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

          <div className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">

            {/* HEADER */}
            <div className="flex items-center justify-between">

              <h2 className="text-2xl font-bold text-white">
                {editingEmployee
                  ? "Edit Employee"
                  : "Add Employee"}
              </h2>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="rounded-xl bg-slate-800 p-2 text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* FORM */}
            <div className="mt-6 grid gap-5 md:grid-cols-2">

              <input
                type="text"
                name="employeeName"
                placeholder="Employee name"
                value={
                  formData.employeeName
                }
                onChange={handleChange}
                className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              />

              <input
                type="text"
                name="designation"
                placeholder="Designation"
                value={
                  formData.designation
                }
                onChange={handleChange}
                className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              />

              <input
                type="text"
                name="department"
                placeholder="Department"
                value={
                  formData.department
                }
                onChange={handleChange}
                className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              >
                <option>
                  Active
                </option>

                <option>
                  Inactive
                </option>
              </select>
            </div>

            {/* ACTIONS */}
            <div className="mt-8 flex justify-end gap-4">

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="rounded-2xl bg-slate-700 px-5 py-3 text-white"
              >
                Cancel
              </button>

              <button
                onClick={
                  handleSaveEmployee
                }
                className="rounded-2xl bg-indigo-500 px-6 py-3 font-semibold text-white transition-all hover:bg-indigo-600"
              >
                {editingEmployee
                  ? "Update Employee"
                  : "Add Employee"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageEmployees;