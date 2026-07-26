import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  ProfileSkillsSection,
  ProfileWrapper,
  ProfileList,
  ProfileItem,
  ProfileItemSpan,
  SkillsWrapper,
  SkillsDesc,
  Bar,
  BarTitle,
  BarPerc,
  BarParent,
  BarParentSpan,
  SectionTitle,
  SpanTitle,
} from "./style.js";

const Profile = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    axios
      .get("js/data.json")
      .then((res) => {
        setSkills(res.data.skills || []);
      })
      .catch((err) => {
        console.error("Error fetching skills data:", err);
      });
  }, []);

  return (
    <ProfileSkillsSection>
      <div className="container">
        <ProfileWrapper>
          <SectionTitle>
            <SpanTitle>My </SpanTitle>Profile
          </SectionTitle>
          <ProfileList>
            <ProfileItem>
              <ProfileItemSpan>Name</ProfileItemSpan>
              Mohammad Alshraa
            </ProfileItem>
            <ProfileItem>
              <ProfileItemSpan>Birthday</ProfileItemSpan>
              18/3/1998
            </ProfileItem>
            <ProfileItem>
              <ProfileItemSpan>Address</ProfileItemSpan>
              Syria
            </ProfileItem>
            <ProfileItem>
              <ProfileItemSpan>Email</ProfileItemSpan>
              mohammad@example.com
            </ProfileItem>
            <ProfileItem>
              <ProfileItemSpan>Website</ProfileItemSpan>
              <ProfileItemSpan $web>www.google.com</ProfileItemSpan>
            </ProfileItem>
          </ProfileList>
        </ProfileWrapper>

        <SkillsWrapper>
          <SectionTitle>
            Some <SpanTitle>skills</SpanTitle>
          </SectionTitle>
          <SkillsDesc>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos
            praesentium blanditiis esse cupiditate, omnis similique.
          </SkillsDesc>

          {skills && skills.length > 0 ? (
            skills.map((skillItem) => (
              <Bar key={skillItem.id}>
                <BarTitle>{skillItem.title}</BarTitle>
                <BarPerc>{skillItem.perc}</BarPerc>
                <BarParent>
                  <BarParentSpan $width={skillItem.perc} />
                </BarParent>
              </Bar>
            ))
          ) : (
            <p>Loading skills...</p>
          )}
        </SkillsWrapper>
      </div>
    </ProfileSkillsSection>
  );
};

export default Profile;
