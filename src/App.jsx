 
import { useState } from "react";
import "./App.css";
import shows from "./shows";
import ShowRow from "./ShowRow";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Footer from "./Footer";

function App() {
  const [search, setSearch] = useState("");

  const filteredShows = shows.filter((show) =>
    show.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar search={search} setSearch={setSearch} />

      {search === "" ? (
        <>
          <Hero />
          <ShowRow title="Trending Shows" shows={shows} />
          <ShowRow title="Popular Shows" shows={shows.slice(0, 5)} />
        </>
      ) : (
        filteredShows.length > 0 ? (
          <ShowRow title="Search Results" shows={filteredShows} />
        ) : (
          <h2 className="no-results">No shows found!</h2>
        )
      )}

      <Footer />
    </div>
  );
}

export default App;
