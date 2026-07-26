import styled from "styled-components";

export const SocialMediaSection = styled.div`
  height: auto;
  overflow: hidden;
`;

export const SocialCard = styled.div`
  width: 33.33%;
  float: left;
  box-sizing: border-box;
  padding: 100px 0 100px 60px;
  background: ${(props) => props.$background || "#333"};

  @media (max-width: 768px) {
    width: 100%;
    float: none;
  }
`;

export const SocialIcon = styled.i`
  width: 50px;
  height: 50px;
  background: #fff;
  text-align: center;
  line-height: 50px;
  color: #888;
  float: left;
  margin-right: 10px;
  margin-top: 23px;
`;

export const SocialDesc = styled.p`
  font-weight: bold;
  text-transform: uppercase;
  font-size: 20px;
  float: left;
  color: #fff;
`;

export const InfoSpan = styled.span`
  display: block;
  margin-bottom: 8px;
  font-weight: ${(props) => (props.$info2 ? "normal" : "bold")};
`;
