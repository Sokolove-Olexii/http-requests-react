import { Component } from "react";
import styled from "styled-components";

export default class ImageGalleryItem extends Component {
  render() {
    const { smallImg, largeImg, onSelect } = this.state;
    return (
      <li className="gallery-item" onClick={() => onSelect(largeImg)}>
        <img src="{smallImg}" alt="" />
      </li>
    );
  }
}
