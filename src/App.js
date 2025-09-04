import SearchBar from "./components/SearchBar";
import searchPics from "./api";
import ImageList from "./components/ImageList";
import { useState } from "react";


function App() {
  const [images, setImages] = useState([]);
    const handleSubmit = async (term) => {
        const result = await searchPics(term);
        setImages(result);
    }
  return (
    <div>
        <SearchBar onSubmit={handleSubmit}/>
        <ImageList images={images} />
    </div>
  );
}
export default App; 