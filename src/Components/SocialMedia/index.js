import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  SocialMediaSection,
  SocialCard,
  SocialIcon,
  SocialDesc,
  InfoSpan,
} from "./style.js";

const SocialMedia = () => {
  const [socials, setSocials] = useState([]);

  useEffect(() => {
    axios
      .get("js/data.json")
      .then((res) => {
        setSocials(res.data.social || []);
      })
      .catch((err) => console.error("Error fetching social data:", err));
  }, []);

  return (
    <SocialMediaSection>
      {socials && socials.length > 0 ? (
        socials.map((socialItem) => (
          <SocialCard key={socialItem.id} $background={socialItem.body_bg}>
            <SocialIcon className={socialItem.icon}></SocialIcon>
            <SocialDesc>
              <InfoSpan>{socialItem.title}</InfoSpan>
              <InfoSpan $info2>{socialItem.body}</InfoSpan>
            </SocialDesc>
          </SocialCard>
        ))
      ) : (
        /* في حال لم يكن الـ API جاهزاً بعد */
        <>
          <SocialCard $background="#3b5998">
            <SocialIcon className="icon fa fa-facebook fa-lg"></SocialIcon>
            <SocialDesc>
              <InfoSpan>Follow Me on</InfoSpan>
              <InfoSpan $info2>Social Facebook</InfoSpan>
            </SocialDesc>
          </SocialCard>

          <SocialCard $background="#498cbf">
            <SocialIcon className="icon fa fa-twitter fa-lg"></SocialIcon>
            <SocialDesc>
              <InfoSpan>Tweet Me on</InfoSpan>
              <InfoSpan $info2>Social twitter</InfoSpan>
            </SocialDesc>
          </SocialCard>

          <SocialCard $background="#cc2127">
            <SocialIcon className="icon fa fa-pinterest fa-lg"></SocialIcon>
            <SocialDesc>
              <InfoSpan>Pin Me on</InfoSpan>
              <InfoSpan $info2>Social Pinterest</InfoSpan>
            </SocialDesc>
          </SocialCard>
        </>
      )}
    </SocialMediaSection>
  );
};

export default SocialMedia;
