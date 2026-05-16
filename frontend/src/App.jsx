import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [manga, setManga] = useState([]);

  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [chapter, setChapter] = useState("");
  const [status, setStatus] = useState("Reading");

  const [editingId, setEditingId] = useState(null);

  const [sortType, setSortType] = useState("title-asc");
  const [searchTerm, setSearchTerm] = useState("");

  async function fetchManga() {
    try {
      const response = await axios.get(
        "http://localhost:5000/manga"
      );

      setManga(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchManga();
  }, []);

  function openAddForm() {
    setEditingId(null);

    setTitle("");
    setChapter("");
    setStatus("Reading");

    setShowForm(true);
  }

  function editManga(item) {
    setEditingId(item.id);

    setTitle(item.title);
    setChapter(item.currentChapter);
    setStatus(item.status);

    setShowForm(true);
  }

  async function deleteManga(id) {
  try {
    await axios.delete(
      `http://localhost:5000/manga/${id}`
    );

    fetchManga();
  } catch (error) {
    console.error(error);
  }
} 

  async function saveManga(e) {
    e.preventDefault();

    const mangaData = {
      title,
      currentChapter: Number(chapter),
      status,
    };

    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/manga/${editingId}`,
          mangaData
        );
      } else {
        await axios.post(
          "http://localhost:5000/manga",
          mangaData
        );
      }

      setShowForm(false);

      fetchManga();
    } catch (error) {
      console.error(error);
    }
  }

const filteredAndSortedManga = [...manga]
  .filter((item) =>
    item.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )
  .sort((a, b) => {
    switch (sortType) {
      case "title-asc":
        return a.title.localeCompare(b.title);

      case "title-desc":
        return b.title.localeCompare(a.title);

      case "chapter-asc":
        return (
          a.currentChapter -
          b.currentChapter
        );

      case "chapter-desc":
        return (
          b.currentChapter -
          a.currentChapter
        );

      default:
        return 0;
    }
  });

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "40px",
        color: "white",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "40px",
        }}
      >
        <h1>Manga Tracker</h1>

        <button
          onClick={openAddForm}
          style={{
            padding: "12px 20px",
            background: "#4ade80",
            border: "none",
            fontWeight: "bold",
            borderRadius: "8px",
          }}
        >
          Add Manga
        </button>
      </div>

      {/* FORM */}

      {showForm && (
        <form
          onSubmit={saveManga}
          style={{
            background: "#1e1e1e",
            padding: "30px",
            borderRadius: "16px",
            marginBottom: "40px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            boxShadow: "0 0 20px rgba(0,0,0,0.3)",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "28px",
            }}
          >
            {editingId
              ? "Edit Manga"
              : "Add New Manga"}
          </h2>

          {/* TITLE */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <label>Manga Title</label>

            <input
              type="text"
              placeholder="Enter manga title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{
                padding: "14px",
                fontSize: "16px",
                borderRadius: "10px",
                border: "1px solid #444",
                background: "#2a2a2a",
                color: "white",
              }}
            />
          </div>

          {/* CHAPTER */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <label>Current Chapter</label>

            <input
              type="number"
              min="0"
              placeholder="0"
              value={chapter}
              onChange={(e) =>
                setChapter(
                  Math.max(0, Number(e.target.value))
                )
              }
              style={{
                padding: "14px",
                fontSize: "16px",
                borderRadius: "10px",
                border: "1px solid #444",
                background: "#2a2a2a",
                color: "white",
              }}
            />
          </div>

          {/* STATUS */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <label>Status</label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
              style={{
                padding: "14px",
                fontSize: "16px",
                borderRadius: "10px",
                border: "1px solid #444",
                background: "#2a2a2a",
                color: "white",
              }}
            >
              <option value="Not Started">
                Not Started
              </option>

              <option value="Reading">
                Reading
              </option>

              <option value="Completed">
                Completed
              </option>

              <option value="On Hold">
                On Hold
              </option>
            </select>
          </div>

          {/* BUTTONS */}

          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "10px",
            }}
          >
            <button
              type="submit"
              style={{
                padding: "14px 20px",
                background: "#4ade80",
                color: "black",
                border: "none",
                fontWeight: "bold",
                borderRadius: "10px",
                fontSize: "16px",
              }}
            >
              {editingId
                ? "Update Manga"
                : "Save Manga"}
            </button>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              style={{
                padding: "14px 20px",
                background: "#444",
                color: "white",
                border: "none",
                borderRadius: "10px",
                fontSize: "16px",
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* FILTERS */}

      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "20px",
          alignItems: "center",
        }}
      >
        {/* SEARCH */}

        <input
          type="text"
          placeholder="Search manga..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          style={{
            flex: 1,
            padding: "12px",
            background: "#1e1e1e",
            border: "1px solid #444",
            borderRadius: "8px",
            color: "white",
            fontSize: "14px",
          }}
        />

        {/* SORT */}

        <select
          value={sortType}
          onChange={(e) =>
            setSortType(e.target.value)
          }
          style={{
            padding: "12px",
            background: "#1e1e1e",
            border: "1px solid #444",
            borderRadius: "8px",
            color: "white",
            fontSize: "14px",
          }}
        >
          <option value="title-asc">
            Title A-Z
          </option>

          <option value="title-desc">
            Title Z-A
          </option>

          <option value="chapter-asc">
            Chapter Low-High
          </option>

          <option value="chapter-desc">
            Chapter High-Low
          </option>
        </select>
      </div>

      {/* LIST */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        {/* HEADER ROW */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "2fr 1fr 1fr 120px",
            padding: "12px 16px",
            background: "#2a2a2a",
            borderRadius: "10px",
            fontWeight: "bold",
            fontSize: "14px",
          }}
        >
          <div>Title</div>
          <div>Chapter</div>
          <div>Status</div>
          <div>Actions</div>
        </div>

        {/* MANGA ROWS */}

       {filteredAndSortedManga.map((item) => (
        <div
          key={item.id}
          style={{
            display: "grid",
            gridTemplateColumns:
              "2fr 1fr 1fr 120px",
            alignItems: "center",
            padding: "10px 16px",
            background: "#1e1e1e",
            borderRadius: "10px",
            fontSize: "14px",
          }}
        >

        {/* TITLE */}

         <div
          style={{
           overflow: "hidden",
           textOverflow: "ellipsis",
           whiteSpace: "nowrap",
           paddingRight: "10px",
          }}
         >
          {item.title}
         </div>

        {/* CHAPTER */}

        <div>
          {item.currentChapter}
        </div>

        {/* STATUS */}

        <div>
          {item.status}
        </div>

        {/* ACTIONS */}

         <div
          style={{
            display: "flex",
              gap: "6px",
          }}
         >
        <button
          onClick={() => editManga(item)}
           style={{
            padding: "6px 10px",
            background: "#60a5fa",
            border: "none",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: "bold",
           }}
         >
           Edit
         </button>

         <button
          onClick={() =>
           deleteManga(item.id)
          }
          style={{
           padding: "6px 10px",
           background: "#ef4444",
           color: "white",
           border: "none",
           borderRadius: "6px",
           fontSize: "12px",
           fontWeight: "bold",
          }}
         >
          Delete
         </button>
         </div>
         </div>
        ))}
      </div>
    </div>
  );
}

export default App;