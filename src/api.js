import axios from "axios";

const searchPics = async (term) => {
  const response = await axios.get("https://api.unsplash.com/search/photos", {
        headers: {
            Authorization: `Client-ID QqK-oPZhkh9FzUl9OuKk9-vDOI527u5wKh8bgvtNLW4`,
        },
        params: {
            query: term,
        },
    });
    return response.data.results;
};
export default searchPics;