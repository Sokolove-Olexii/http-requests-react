import "./App.css";
import Searchbar from "./component/Searchbar";
import ImageGallery from "./component/ImageGallery";
import Button from "./component/Button";
import Loader from "./component/Loader";
import Modal from "./component/Modal";
import { Component } from "react";

const API_KEY = "36609011-61ae1cd37a6d0352dff5d0631";
const BASE_URL = "https://pixabay.com/api/";

export default class App extends Component {
  state = {
    images: [],
    query: "",
    page: 1,
    isLoading: false,
    selectedImage: null,
  };

  componentDidUpdate(prevProps, prevState) {
    if (
      prevState.query !== this.state.query ||
      prevState.page !== this.state.page
    ) {
      this.fetchImages();
    }
  }

  fetchImages = async () => {
    const { query, page } = this.state;
    if (!query) return;

    this.setState({ isLoading: true });

    try {
      const response = await fetch(
        `${BASE_URL}?q=${query}&page=${page}&key=${API_KEY}&image_type=photo&orientation=horizontal&per_page=12`
      );
      const data = await response.json();
    } catch (error) {
      console.error("Виникла помилка", error);
    }
  };

  handleSearch = (newQuery) => {
    if (newQuery === this.state.query) return;
    this.setState({ query: newQuery, page: 1, images: [] });
  };

  selectImage = (imageURL) => {
    this.setState({ selectedImage: imageURL });
  };

  loadMore = () => {
    this.setState((prev) => ({ page: prev.page + 1 }));
  };

  closeModal = () => {
    this.setState({ selectImage: null });
  };

  render() {
    const { images, isLoading, selectedImage } = this.state;
    return (
      <div className="App">
        <Searchbar onSubmit={this.handleSearch} />
        <ImageGallery images={images} onSelected={this.selectImage} />
        {isLoading && <Loader />}
        {images.length > 0 && !isLoading && <Button onClick={this.loadMore} />}
        {selectedImage && (
          <Modal image={selectedImage} onClick={this.closeModal} />
        )}
      </div>
    );
  }
}
