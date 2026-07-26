import React from "react";
import {
  CreativeSection,
  CreativeInfo,
  InfoTitle,
  SpanTitle,
  InfoDir,
  InfoDesc,
  DescLink,
} from "./style.js";

const About = () => {
  return (
    <CreativeSection>
      <div className="container">
        <CreativeInfo>
          <InfoTitle>
            <SpanTitle>This is</SpanTitle> Me
          </InfoTitle>
          <InfoDir>Creative Director</InfoDir>
          <InfoDesc>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Enim est{" "}
            <DescLink href="#">explicabo</DescLink> maxime quibusdam quaerat
            nihil aliquid aperiam deleniti, repellendus dolorum. Possimus nisi
            cupiditate ad veritatis?
          </InfoDesc>
          <InfoDesc>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Enim est
            explicabo maxime quibusdam quaerat nihil aliquid aperiam deleniti,
            repellendus dolorum. Possimus nisi cupiditate ad veritatis?
          </InfoDesc>
        </CreativeInfo>
      </div>
    </CreativeSection>
  );
};

export default About;
