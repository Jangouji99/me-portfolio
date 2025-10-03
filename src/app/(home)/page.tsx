import AboutSection from "@/components/about/AboutSection";
import PricingSection from "@/components/pricing/PricingSection";
import ProcessSection from "@/components/process/ProcessSection";
import ProjectSection from "@/components/project/ProjectSection";
import QuestionSection from "@/components/question/QuestionSection";
import ReviewSection from "@/components/review/ReviewSection";
import ServiceSection from "@/components/service/ServiceSection";

export default function Home() {
  return (
    <>
      <AboutSection />
      <ProjectSection/>
      <ServiceSection/>
      <PricingSection/>
      <ProcessSection/>
      <ReviewSection/>
      <QuestionSection/>
      {/* <WhyChooseSection/>
      <ExperienceSection/> */}
    </>
  );
}
