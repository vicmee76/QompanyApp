import React from 'react';
import styled from 'styled-components';
import Container from '../ui/Container';

const Section = styled.section`
  padding: 80px 0;
  background: white;
  
  @media (max-width: 768px) {
    padding: 60px 0;
  }
  
  @media (max-width: 480px) {
    padding: 40px 0;
  }
`;

const SectionTitle = styled.h2`
  text-align: center;
  margin-bottom: 16px;
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 700;
  color: #111827;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    margin-bottom: 12px;
  }
`;

const SectionSubtitle = styled.p`
  text-align: center;
  margin-bottom: 64px;
  font-size: clamp(16px, 2.5vw, 18px);
  color: #6b7280;
  font-weight: 400;
  line-height: 1.6;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 768px) {
    margin-bottom: 48px;
    max-width: 500px;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 32px;
    max-width: 100%;
    padding: 0 16px;
  }
`;

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    gap: 24px;
    grid-template-columns: 1fr;
  }
  
  @media (max-width: 480px) {
    gap: 20px;
  }
`;

const TestimonialCard = styled.div`
  background: #f8fafc;
  border-radius: 16px;
  padding: 32px 24px;
  border: 1px solid #e5e7eb;
  position: relative;
  
  &:before {
    content: '"';
    position: absolute;
    top: 20px;
    left: 24px;
    font-size: 48px;
    color: rgb(8, 129, 255);
    font-family: serif;
    line-height: 1;
  }
  
  @media (max-width: 768px) {
    padding: 24px 20px;
    
    &:before {
      top: 16px;
      left: 20px;
      font-size: 40px;
    }
  }
  
  @media (max-width: 480px) {
    padding: 20px 16px;
    
    &:before {
      top: 12px;
      left: 16px;
      font-size: 32px;
    }
  }
`;

const TestimonialText = styled.p`
  font-size: 16px;
  color: #374151;
  line-height: 1.6;
  margin-bottom: 24px;
  padding-left: 24px;
  
  @media (max-width: 768px) {
    font-size: 15px;
    margin-bottom: 20px;
    padding-left: 20px;
  }
  
  @media (max-width: 480px) {
    font-size: 14px;
    margin-bottom: 16px;
    padding-left: 16px;
  }
`;

const TestimonialAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding-left: 24px;
  
  @media (max-width: 768px) {
    padding-left: 20px;
  }
  
  @media (max-width: 480px) {
    padding-left: 16px;
  }
`;

const AuthorAvatar = styled.div`
  width: 48px;
  height: 48px;
  background: rgb(8, 129, 255);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 18px;
  
  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }
  
  @media (max-width: 480px) {
    width: 36px;
    height: 36px;
    font-size: 14px;
  }
`;

const AuthorInfo = styled.div`
  flex: 1;
`;

const AuthorName = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 2px;
  
  @media (max-width: 768px) {
    font-size: 15px;
  }
  
  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

const AuthorTitle = styled.div`
  font-size: 14px;
  color: #6b7280;
  
  @media (max-width: 768px) {
    font-size: 13px;
  }
  
  @media (max-width: 480px) {
    font-size: 12px;
  }
`;

const CompanyName = styled.div`
  font-size: 14px;
  color: rgb(8, 129, 255);
  font-weight: 500;
  
  @media (max-width: 768px) {
    font-size: 13px;
  }
  
  @media (max-width: 480px) {
    font-size: 12px;
  }
`;

const TestimonialsSection = () => {
  const testimonials = [
    {
      text: "QompanyApp has transformed our customer support. We've reduced ticket volume by 75% and our customers love the instant responses. Setup took less than 10 minutes!",
      author: "Sarah Johnson",
      title: "Customer Success Manager",
      company: "TechFlow Solutions",
      avatar: "SJ"
    },
    {
      text: "The AI assistant understands our product better than some of our new hires. It's like having a knowledgeable team member available 24/7. ROI was immediate.",
      author: "Michael Chen",
      title: "Head of Operations",
      company: "InnovateCorp",
      avatar: "MC"
    },
    {
      text: "Our sales team productivity increased by 40% since implementing QompanyApp. Prospects get instant answers to technical questions, and our conversion rates have improved significantly.",
      author: "Emily Rodriguez",
      title: "VP of Sales",
      company: "GrowthFirst",
      avatar: "ER"
    }
  ];

  return (
    <Section id="testimonials">
      <Container>
        <SectionTitle>What Our Customers Say</SectionTitle>
        <SectionSubtitle>
          Join hundreds of companies that have transformed their customer experience with QompanyApp.
        </SectionSubtitle>
        
        <TestimonialsGrid>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index}>
              <TestimonialText>{testimonial.text}</TestimonialText>
              <TestimonialAuthor>
                <AuthorAvatar>{testimonial.avatar}</AuthorAvatar>
                <AuthorInfo>
                  <AuthorName>{testimonial.author}</AuthorName>
                  <AuthorTitle>{testimonial.title}</AuthorTitle>
                  <CompanyName>{testimonial.company}</CompanyName>
                </AuthorInfo>
              </TestimonialAuthor>
            </TestimonialCard>
          ))}
        </TestimonialsGrid>
      </Container>
    </Section>
  );
};

export default TestimonialsSection;
