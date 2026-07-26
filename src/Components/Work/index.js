import React, { Component } from "react";
import axios from "axios";
import {
  WorkSection,
  WorkTitle,
  Span,
  WorkPart,
  Icon,
  PartTitle,
  Line,
  PartDesc,
} from "./style.js";

class Work extends Component {
  state = {
    works: [],
  };

  componentDidMount() {
    axios.get("js/data.json").then((res) => {
      this.setState({ works: res.data.works });
    });
  }

  render() {
    const { works } = this.state;

    return (
      <WorkSection>
        <div className="container">
          <WorkTitle>
            <Span>My</Span> Work
          </WorkTitle>

          {works.map((item) => (
            <WorkPart $first={item.id === 1} key={item.id}>
              <Icon className={item.icon_name}></Icon>
              <PartTitle>{item.title}</PartTitle>
              <Line />
              <PartDesc>{item.body}</PartDesc>
            </WorkPart>
          ))}
        </div>
      </WorkSection>
    );
  }
}

export default Work;
