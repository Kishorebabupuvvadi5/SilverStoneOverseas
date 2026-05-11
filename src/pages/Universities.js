import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Universities.css";

const universitiesData = [
    {
    name: "Harvard University",
    country: "USA",
    flag: "https://flagcdn.com/w600/us.png",
    course: "Computer Science",
    intake: "Fall 2025",
  },
  {
    name: "Stanford University",
    country: "USA",
    flag: "https://flagcdn.com/w600/us.png",
    course: "MBA",
    intake: "Spring 2025",
  },
  {
    name: "University of Toronto",
    country: "Canada",
    flag: "https://flagcdn.com/w600/ca.png",
    course: "Engineering",
    intake: "Fall 2025",
  },
  {
    name: "University of Sydney",
    country: "Australia",
    flag: "https://flagcdn.com/w600/au.png",
    course: "Data Science",
    intake: "Summer 2025",
  },
  {
    name: "Harvard University",
    country: "USA",
    flag: "https://flagcdn.com/w600/us.png",
    course: "Computer Science",
    intake: "Fall 2025",
  },
  {
    name: "Stanford University",
    country: "USA",
    flag: "https://flagcdn.com/w600/us.png",
    course: "MBA",
    intake: "Spring 2025",
  },
  {
    name: "University of Toronto",
    country: "Canada",
    flag: "https://flagcdn.com/w600/ca.png",
    course: "Engineering",
    intake: "Fall 2025",
  },
  {
    name: "University of Sydney",
    country: "Australia",
    flag: "https://flagcdn.com/w600/au.png",
    course: "Data Science",
    intake: "Summer 2025",
  },
];

function Universities() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const [search, setSearch] = useState("");
  const [countries, setCountries] = useState(
    params.get("country") ? [params.get("country")] : []
  );
  const [courses, setCourses] = useState([]);
  const [intakes, setIntakes] = useState([]);
  const [page, setPage] = useState(1);
  const [loadedImages, setLoadedImages] = useState({});

  const perPage = 4;

  const toggle = (value, state, setState) => {
    setState(
      state.includes(value)
        ? state.filter((v) => v !== value)
        : [...state, value]
    );
  };

  const removeChip = (value, type) => {
    if (type === "country")
      setCountries(countries.filter((c) => c !== value));
    if (type === "course")
      setCourses(courses.filter((c) => c !== value));
    if (type === "intake")
      setIntakes(intakes.filter((i) => i !== value));
  };

  const clearFilters = () => {
    setCountries([]);
    setCourses([]);
    setIntakes([]);
  };

  const filtered = universitiesData.filter((u) => {
    return (
      (countries.length === 0 || countries.includes(u.country)) &&
      (courses.length === 0 || courses.includes(u.course)) &&
      (intakes.length === 0 || intakes.includes(u.intake)) &&
      (u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.country.toLowerCase().includes(search.toLowerCase()))
    );
  });

  const paginated = filtered.slice(
    (page - 1) * perPage,
    page * perPage
  );

  return (
    <>
      {/* HERO */}
      <section className="uni-hero">
        <h1>Find Your Perfect University 🎓</h1>

        <div className="hero-search">
          <input
            placeholder="Search universities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      {/* CHIPS */}
      <div className="chips-bar">
        {[...countries].map((c) => (
          <div className="chip" key={c}>
            {c}
            <span onClick={() => removeChip(c, "country")}>✕</span>
          </div>
        ))}

        {[...courses].map((c) => (
          <div className="chip" key={c}>
            {c}
            <span onClick={() => removeChip(c, "course")}>✕</span>
          </div>
        ))}

        {[...intakes].map((i) => (
          <div className="chip" key={i}>
            {i}
            <span onClick={() => removeChip(i, "intake")}>✕</span>
          </div>
        ))}

        {(countries.length || courses.length || intakes.length) > 0 && (
          <button className="clear-btn" onClick={clearFilters}>
            Clear All
          </button>
        )}
      </div>

      <div className="uni-page">

        {/* SIDEBAR */}
        <div className="sidebar">

          <div className="filter-group">
            <p>Country</p>
            {["USA", "Canada", "Australia"].map((c) => (
              <div
                key={c}
                className={`filter-item ${
                  countries.includes(c) ? "active" : ""
                }`}
                onClick={() => toggle(c, countries, setCountries)}
              >
                {c}
              </div>
            ))}
          </div>

          <div className="filter-group">
            <p>Course</p>
            {["Computer Science", "MBA", "Engineering", "Data Science"].map((c) => (
              <div
                key={c}
                className={`filter-item ${
                  courses.includes(c) ? "active" : ""
                }`}
                onClick={() => toggle(c, courses, setCourses)}
              >
                {c}
              </div>
            ))}
          </div>

          <div className="filter-group">
            <p>Intake</p>
            {["Fall 2025", "Spring 2025", "Summer 2025"].map((i) => (
              <div
                key={i}
                className={`filter-item ${
                  intakes.includes(i) ? "active" : ""
                }`}
                onClick={() => toggle(i, intakes, setIntakes)}
              >
                {i}
              </div>
            ))}
          </div>

        </div>

        {/* CONTENT */}
        <div className="content">

          <h5>{filtered.length} Results</h5>

          <div className="uni-list">
            {paginated.map((u, i) => (
              <div className="uni-card" key={i}>

                <div className="img-wrapper">
                  <img
                    src={u.flag}
                    alt=""
                    loading="lazy"
                    className={`lazy-img ${loadedImages[i] ? "loaded" : ""}`}
                    onLoad={() =>
                      setLoadedImages((prev) => ({ ...prev, [i]: true }))
                    }
                  />
                </div>

                <div className="uni-info">
                  <h5>{u.name}</h5>
                  <p>{u.country} • {u.course}</p>
                  <p className="intake">Intake: {u.intake}</p>
                </div>

              </div>
            ))}
          </div>

          {/* PAGINATION */}
          <div className="pagination">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Prev
            </button>

            <span>Page {page}</span>

            <button
              disabled={page * perPage >= filtered.length}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>

        </div>

      </div>
    </>
  );
}

export default Universities;