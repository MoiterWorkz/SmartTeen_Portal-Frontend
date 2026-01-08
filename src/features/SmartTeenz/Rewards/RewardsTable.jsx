// components/QuizTable.jsx
import React, { useState, useMemo } from "react";
import {
  Calendar,
  Clock,
  Eye,
  Search,
  ChevronLeft,
  ChevronRight,
  Funnel,
} from "lucide-react";

// ------------------ DUMMY DATA ------------------
// ------------------ REWARD DATA (Converted from Screenshot) ------------------
const dummyQuizData = [
  {
    id: "RWA001",
    parent: "Priya Sharma",
    teen: "Tanvi Sharma",
    reward: "Gold Star Badge",
    category: "Badge",
    points: 500,
    dateAssigned: "12 Jan 2025",
    redeemed: "Yes",
    redeemedIn: "School Achievement",
  },
  {
    id: "RWA002",
    parent: "Ramesh Kumar",
    teen: "Arjun Kumar",
    reward: "₹100 Amazon Voucher",
    category: "Item",
    points: 1000,
    dateAssigned: "10 Jan 2025",
    redeemed: "No",
    redeemedIn: "—",
  },
  {
    id: "RWA003",
    parent: "Meena Devi",
    teen: "Neelima Devi",
    reward: "Extra Screen Time",
    category: "Privilege",
    points: 250,
    dateAssigned: "11 Jan 2025",
    redeemed: "Yes",
    redeemedIn: "1 hr digital extension",
  },
  {
    id: "RWA004",
    parent: "Suresh Patel",
    teen: "Riya Patel",
    reward: "Pizza Party",
    category: "Custom",
    points: 750,
    dateAssigned: "13 Jan 2025",
    redeemed: "Yes",
    redeemedIn: "Family celebration",
  },
  {
    id: "RWA005",
    parent: "Anjali Reddy",
    teen: "Karthik Reddy",
    reward: "Silver Achievement Badge",
    category: "Badge",
    points: 300,
    dateAssigned: "14 Jan 2025",
    redeemed: "No",
    redeemedIn: "—",
  },
  {
    id: "RWA006",
    parent: "Priya Sharma",
    teen: "Priya Singh",
    reward: "₹50 Book Voucher",
    category: "Item",
    points: 450,
    dateAssigned: "15 Jan 2025",
    redeemed: "Yes",
    redeemedIn: "Reading milestone",
  },
  {
    id: "RWA007",
    parent: "Lakshmi Iyer",
    teen: "Aditya Iyer",
    reward: "Movie Night",
    category: "Privilege",
    points: 600,
    dateAssigned: "16 Jan 2025",
    redeemed: "No",
    redeemedIn: "—",
  },
  {
    id: "RWA008",
    parent: "Rajesh Gupta",
    teen: "Sneha Gupta",
    reward: "Gaming Hour Extension",
    category: "Privilege",
    points: 400,
    dateAssigned: "17 Jan 2025",
    redeemed: "Yes",
    redeemedIn: "Weekend bonus",
  },
  {
    id: "RWA009",
    parent: "Ramesh Kumar",
    teen: "Rohan Nair",
    reward: "Bronze Medal Badge",
    category: "Badge",
    points: 250,
    dateAssigned: "18 Jan 2025",
    redeemed: "No",
    redeemedIn: "—",
  },
  {
    id: "RWA010",
    parent: "Arun Menon",
    teen: "Divya Menon",
    reward: "₹200 Shopping Voucher",
    category: "Item",
    points: 550,
    dateAssigned: "19 Jan 2025",
    redeemed: "Yes",
    redeemedIn: "Birthday gift",
  },
];


// ------------------ QUIZ TABLE COMPONENT ------------------
const QuizTable = ({ setSelectedQuiz }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  // ------------------ FILTER LOGIC ------------------
  const filteredData = useMemo(() => {
    return dummyQuizData.filter((item) => {
      const matchesSearch =
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.parent.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.teen.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.reward.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        !categoryFilter || item.category === categoryFilter;

      const matchesStatus =
        !statusFilter || item.redeemed === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [searchQuery, categoryFilter, statusFilter]);


  // ------------------ PAGINATION ------------------
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <>
      {/* ------------------ FILTER BAR ------------------ */}
      <div className="w-full bg-card/30 rounded-xl p-6 simple-card enhanced-border space-y-6 table-card">

        {/* SEARCH BAR */}
        <div className="flex items-center">
          <div className="search-box relative flex-1">
            <Search className="absolute left-3 top-3 text-muted-foreground h-4 w-4" />
            <input
              className="search-input-approval !w-full pl-10 py-2 text-sm md:text-base rounded-lg"
              placeholder="Search by Parent, Teen, or Reward Name"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        {/* FILTER ROW */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">

          {/* CATEGORY */}
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Reward Category</label>
            <select
              className="form-input w-full"
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">All Categories</option>
              <option value="Badge">Badge</option>
              <option value="Item">Item</option>
              <option value="Privilege">Privilege</option>
              <option value="Custom">Custom</option>
            </select>
          </div>

          {/* REDEEMED STATUS */}
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Redeemed Status</label>
            <select
              className="form-input w-full"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">All</option>
              <option value="Yes">Redeemed</option>
              <option value="No">Not Redeemed</option>
            </select>
          </div>

          {/* FILTER BUTTON */}
          <div className="flex items-end  gap-2">
            <button className="reset-btn">
              <Funnel className="w-4 h-4" />
              Filter
            </button>
            <button className="reset-btn"
             onClick={() => {
                setCategoryFilter("");
                setStatusFilter("");
                setSearchQuery("");
                setCurrentPage(1);
              }}
            >Reset</button>
          </div>
        </div>
      </div>


      {/* ------------------ QUIZ TABLE ------------------ */}
      <div className="table-card mt-[18px]">
        <div className="table-header">
          <div className="flex items-center gap-2 primary-color">
            <Eye className="w-4 h-4" />
            <p className="user-table-header">Assigned Quiz List</p>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Assignment ID</th>
                <th>Parent Name</th>
                <th>Teen Name</th>
                <th>Reward Name</th>
                <th>Reward Category</th>
                <th>Points</th>
                <th>Date Assigned</th>
                <th>Redeemed</th>
                <th>Redeemed In</th>
              </tr>
            </thead>


            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((row, i) => (
                  <tr key={i}>
                    <td>{row.id}</td>
                    <td>{row.parent}</td>
                    <td>{row.teen}</td>

                    <td>{row.reward}</td>

                    <td>
                      <span
                        className={`px-2 py-1 rounded text-[10px] ${row.category === "Badge"
                          ? "superuser"
                          : row.category === "Item"
                            ? "infra"
                            : row.category === "Privilege"
                              ? "checker"
                              : "maker"
                          }`}
                      >
                        {row.category}
                      </span>
                    </td>

                    <td>{row.points} pts</td>

                    <td>{row.dateAssigned}</td>

                    <td className={row.redeemed === "Yes" ? "text-green-500" : "text-red-500"}>
                      {row.redeemed}
                    </td>

                    <td>{row.redeemedIn}</td>

                  </tr>

                ))
              ) : (
                <tr>
                  <td colSpan="12" className="text-center py-4 text-gray-500">
                    No quizzes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default QuizTable;
