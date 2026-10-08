import React from "react";
import data from "../data/complexData.json";

// Skills : each Area contains an inner array SkillSet
class Example2 extends React.Component {
  render() {
    return (
      <div>
        {data.Skills.map((skill) => (
          <div key={skill.Area}>
            <h3>{skill.Area}</h3>
            <ul>
              {skill.SkillSet.map((item) => (
                <li key={item.Name}>{item.Name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }
}

export default Example2;
