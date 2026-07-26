import styled from "styled-components";

export const PortfolioSection = styled.div`
  background: #f8f8f8;
  padding-top: 20px;
  overflow: hidden;
`;

export const PortfolioTitle = styled.h2`
  text-align: center;
  font-size: 35px;
`;

export const Span = styled.span`
  font-weight: normal;
`;

export const PortfolioList = styled.ul`
  list-style: none;
  text-align: center;
  margin: 20px 0;
`;

export const PortfolioItem = styled.li`
  display: inline-block;
  width: 100px;
  padding: 10px;
  background: ${(props) => (props.$active ? "#eb5424" : "transparent")};
  color: ${(props) => (props.$active ? "#fff" : "#000")};
  cursor: pointer;
`;

export const ImageWrapper = styled.div`
  width: 25%;
  float: left;
  font-size: 0;
  position: relative;
  display: inline-block;

  &:hover > p {
    opacity: 1;
  }
`;

export const Image = styled.img`
  width: 100%;
  height: auto;
  display: block; /* يزيل الفراغ السفلي لضمان مطابقة الارتفاع */
`;

export const Overlay = styled.p`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(235, 84, 36, 0.7);
  font-size: 15px;
  opacity: 0;
  transition: opacity 0.3s ease;
  margin: 0;
`;

export const OverlaySpan = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  display: block;
  padding: 10px 20px;
  cursor: pointer;
  border: 2px solid #eb5424;
  color: #000;
`;
