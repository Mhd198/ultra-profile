import React, { Component } from "react";
import Footer from "./../Footor";
import {
  ContactSection,
  ContactTitle,
  Span,
  Form,
  Input,
  FormInput,
  InputText,
  InputEmail,
  InputExp,
  Textarea,
  InputSubmit,
} from "./style.js";
const Contact = () => {
  return (
    <>
      <ContactSection>
        <div className="container">
          <ContactTitle>
            <Span>Drop </Span>Me A line
          </ContactTitle>
          <Form action="">
            <FormInput>
              <InputText type="text" placeholder="Your Name" />
              <InputEmail type="email" placeholder="Your Email" />
            </FormInput>
            <inpInputExp type="text" class="sub" placeholder="Your Subject" />
            <Textarea cols="30" rows="10" placeholder="Your Message"></Textarea>
            <inpuInputSubmit type="submit" value="Send Message" />
          </Form>
        </div>
      </ContactSection>
      <Footer />
    </>
  );
};

export default Contact;
