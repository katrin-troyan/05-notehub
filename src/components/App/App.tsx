import { useState } from "react";
import { useDebounce } from "use-debounce";
import NoteList from "../NoteList/NoteList";
import Pagination from "../Pagination/Pagination";
import css from "./App.module.css";
import Modal from "../Modal/Modal";
import SearchBox from "../SearchBox/SearchBox";

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm] = useDebounce(searchTerm, 500);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={searchTerm} onChange={setSearchTerm} />
        <Pagination currentPage={currentPage} onPageChange={setCurrentPage} />
        <button className={css.button} onClick={openModal}>
          Create note +
        </button>
      </header>

      <NoteList currentPage={currentPage} search={debouncedSearchTerm} />

      {isModalOpen && <Modal onClose={closeModal} />}
    </div>
  );
}

export default App;
