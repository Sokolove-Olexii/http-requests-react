import { Component } from "react";
import ImageGalleryItem from "./ImageGalleryItem";
import styled from "styled-components";

export default class ImageGallery extends Component {
  render() {
    const { images, onSelect, smallImg, largeImg } = this.props;
    return (
      <ul className="gallery">
        {images.map(({ id }) => (
          <ImageGalleryItem
            key={id}
            onSelect={onSelect}
            largeImg={largeImg}
            smallImg={smallImg}
          />
        ))}
      </ul>
    );
  }
}
