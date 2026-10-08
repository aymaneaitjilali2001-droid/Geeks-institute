import React from "react";
import data from "../data/complexData.json";

// Experiences : each company contains an inner array roles
class Example3 extends React.Component {
  render() {
    return (
      <div>
        {data.Experiences.map((experience) => (
          <div key={experience.companyName} className="mb-4">
            <img src={experience.logo} alt="logo" width="100" />
            <br />
            <a href={experience.url} target="_blank" rel="noreferrer">
              {experience.companyName}
            </a>
            {experience.roles.map((role) => (
              <div key={role.title}>
                <h4>{role.title}</h4>
                <p>
                  {role.startDate} - {role.endDate} | {role.location}
                </p>
                <p>{role.description}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }
}

export default Example3;
