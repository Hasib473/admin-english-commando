import { useState } from "react";
import { FaTrashAlt } from "react-icons/fa";

const allUsers = [
  { id: 1,  name: "Eleanor Shellstrop", email: "eleanor@example.com",   registrationDate: "Oct 12, 2023", lastLogin: "2 hours ago" },
  { id: 2,  name: "Chidi Anagonye",     email: "chidi.a@example.com",   registrationDate: "Nov 04, 2023", lastLogin: "Yesterday"   },
  { id: 3,  name: "Tahani Al-Jamil",    email: "tahani@example.com",    registrationDate: "Jan 15, 2024", lastLogin: "5 mins ago"  },
  { id: 4,  name: "Jason Mendoza",      email: "jmendoza@example.com",  registrationDate: "Feb 28, 2024", lastLogin: "Last week"   },
  { id: 5,  name: "Michael",            email: "architect@example.com", registrationDate: "Sep 01, 2022", lastLogin: "Just now"    },
  { id: 6,  name: "Janet",              email: "janet@example.com",     registrationDate: "Mar 10, 2023", lastLogin: "3 days ago"  },
  { id: 7,  name: "Trevor Boyce",       email: "trevor@example.com",    registrationDate: "Apr 22, 2023", lastLogin: "1 hour ago"  },
  { id: 8,  name: "Simone Garnett",     email: "simone@example.com",    registrationDate: "May 18, 2023", lastLogin: "Last month"  },
  { id: 9,  name: "Kamilah Al-Jamil",   email: "kamilah@example.com",   registrationDate: "Jun 30, 2023", lastLogin: "2 days ago"  },
  { id: 10, name: "Doug Forcett",       email: "doug@example.com",      registrationDate: "Jul 14, 2023", lastLogin: "4 hours ago" },
  { id: 11, name: "Pillboi",            email: "pillboi@example.com",   registrationDate: "Aug 05, 2023", lastLogin: "Yesterday"   },
  { id: 12, name: "Bambadjan Bamba",    email: "bambadjan@example.com", registrationDate: "Sep 19, 2023", lastLogin: "Just now"    },
  { id: 13, name: "Gunnar Gunnerson",   email: "gunnar@example.com",    registrationDate: "Oct 28, 2023", lastLogin: "5 mins ago"  },
  { id: 14, name: "Hypatia",            email: "hypatia@example.com",   registrationDate: "Dec 01, 2023", lastLogin: "2 hours ago" },
  { id: 15, name: "Aristotle",          email: "aristotle@example.com", registrationDate: "Jan 03, 2024", lastLogin: "Last week"   },
  { id: 16, name: "Kierkegaard",        email: "kierk@example.com",     registrationDate: "Feb 11, 2024", lastLogin: "3 days ago"  },
  { id: 17, name: "Brent Norwalk",      email: "brent@example.com",     registrationDate: "Mar 22, 2024", lastLogin: "Yesterday"   },
  { id: 18, name: "Linda Nguyen",       email: "linda@example.com",     registrationDate: "Apr 09, 2024", lastLogin: "Just now"    },
  { id: 19, name: "Randy Cunningham",   email: "randy@example.com",     registrationDate: "May 01, 2024", lastLogin: "1 hour ago"  },
  { id: 20, name: "Simone Weber",       email: "simonew@example.com",   registrationDate: "Jun 15, 2024", lastLogin: "Last month"  },
  { id: 21, name: "Donna Shellstrop",   email: "donna@example.com",     registrationDate: "Jul 20, 2024", lastLogin: "4 hours ago" },
  { id: 22, name: "Val Giannopoulos",   email: "val@example.com",       registrationDate: "Aug 02, 2024", lastLogin: "2 days ago"  },
  { id: 23, name: "Tomás Mencia",       email: "tomas@example.com",     registrationDate: "Sep 10, 2024", lastLogin: "5 mins ago"  },
  { id: 24, name: "Zorpanthia Rex",     email: "zorp@example.com",      registrationDate: "Oct 01, 2024", lastLogin: "Just now"    },
];

const PAGE_SIZE = 5;

export default function UserManagement() {
  const [users, setUsers] = useState(allUsers);
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(users.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const paginated = users.slice(start, start + PAGE_SIZE);

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#dce8f5] px-4 sm:px-8 py-7 font-sans">

      <div className="flex items-start justify-between mb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1a2e4a]">User Management</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage platform access and user details.</p>
        </div>
        <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-[13px] font-semibold px-3 sm:px-4 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap">
          <span className="text-base leading-none">+</span>
          <span className="hidden sm:inline">ADD NEW USER</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-blue-100 overflow-hidden shadow-sm">

        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-blue-100 bg-white">
                <th className="text-left px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-widest w-[22%]">Name</th>
                <th className="text-left px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-widest w-[26%]">Email</th>
                <th className="text-left px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-widest w-[20%]">Registration Date</th>
                <th className="text-left px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-widest w-[18%]">Last Login</th>
                <th className="text-right px-5 py-3.5 text-[11px] font-semibold text-gray-500 uppercase tracking-widest w-[14%]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((user, idx) => (
                <tr key={user.id} className={`border-b border-blue-50 hover:bg-blue-50/40 transition-colors ${idx === paginated.length - 1 ? "border-b-0" : ""}`}>
                  <td className="px-5 py-3.5 font-semibold text-[#1a3a5c] text-sm">{user.name}</td>
                  <td className="px-5 py-3.5 text-gray-600 text-sm">{user.email}</td>
                  <td className="px-5 py-3.5 text-gray-600 text-sm">{user.registrationDate}</td>
                  <td className="px-5 py-3.5 text-gray-600 text-sm">{user.lastLogin}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button onClick={() => handleDelete(user.id)} className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer">
                      <FaTrashAlt size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="sm:hidden divide-y divide-blue-50">
          {paginated.map((user) => (
            <div key={user.id} className="px-4 py-3.5 flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#1a3a5c] text-sm truncate">{user.name}</p>
                <p className="text-xs text-gray-500 mt-0.5 truncate">{user.email}</p>
                <div className="flex flex-wrap gap-x-3 mt-1.5 text-[11px] text-gray-400">
                  <span>Registered: {user.registrationDate}</span>
                  <span>Login: {user.lastLogin}</span>
                </div>
              </div>
              <button onClick={() => handleDelete(user.id)} className="text-gray-400 hover:text-red-500 transition-colors mt-1">
                <FaTrashAlt size={13} />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between px-5 py-3.5 border-t border-blue-100 bg-white">
          <p className="text-xs sm:text-sm text-gray-500">
            Showing {users.length === 0 ? 0 : start + 1} to {Math.min(start + PAGE_SIZE, users.length)} of {users.length} entries
          </p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="w-7 h-7 flex items-center justify-center rounded border border-blue-200 text-blue-600 hover:bg-blue-50 disabled:opacity-40">
              ‹
            </button>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages || users.length === 0} className="w-7 h-7 flex items-center justify-center rounded border border-blue-200 text-blue-600 hover:bg-blue-50 disabled:opacity-40">
              ›
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}