import TestimonialCard from '../TestimonialCard';
import student1 from '@assets/generated_images/Student_success_portrait_one_0d18365e.png';
import student2 from '@assets/generated_images/Student_success_portrait_two_2dcb9f38.png';

export default function TestimonialCardExample() {
  return (
    <div className="grid gap-6 md:grid-cols-2 max-w-6xl mx-auto p-8">
      <TestimonialCard
        quote="Akkedis Digital's strategies significantly boosted our enrollment numbers. Their team understands adult education schools."
        name="Christine Berdiansky"
        role="Program Administrator"
        organization="Santa Clara Adult Education"
        image={student1}
      />
      <TestimonialCard
        quote="The website redesign by Akkedis Digital improved our user engagement tremendously. Highly recommend their services!"
        name="Brigette Luna"
        role="Vice Principal"
        organization="Berkeley Adult School"
        image={student2}
      />
    </div>
  );
}
