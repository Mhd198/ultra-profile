import styled from "styled-components";

export const CreativeSection = styled.div`
  min-height: 500px;
  padding: 50px 0;
  background: url("images/creative/about-bg.jpg");
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  overflow: hidden;
`;

export const CreativeInfo = styled.div`
  padding-top: 50px;
  width: 50%;
  float: right;
`;

export const InfoTitle = styled.h2`
  font-weight: bold;
  font-size: 50px;
`;

export const SpanTitle = styled.span`
  font-weight: normal;
`;

export const InfoDir = styled.h4`
  font-size: 40px;
  color: #eb5424;
  margin-bottom: 20px;
`;

export const InfoDesc = styled.p`
  color: #000;
  margin-bottom: 15px;
  line-height: 1.8;
`;

export const DescLink = styled.a`
  text-decoration: none;
`;
