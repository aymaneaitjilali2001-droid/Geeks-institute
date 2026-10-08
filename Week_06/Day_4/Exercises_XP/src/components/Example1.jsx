import React from "react";
import data from "../data/complexData.json";

class Example1 extends React.Component {
  render() {
    return (
      <ul>
        {data.SocialMedias.map((link) => (
          <li key={link}>
            <a href={link} target="_blank" rel="noreferrer">
              {link}
            </a>
          </li>
        ))}
      </ul>
    );
  }
}

export default Example1;
