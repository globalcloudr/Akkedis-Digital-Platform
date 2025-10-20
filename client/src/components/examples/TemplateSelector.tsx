import TemplateSelector from '../TemplateSelector';
import { useState } from 'react';
import campusImage from '@assets/generated_images/Education_campus_building_exterior_b218f45b.png';
import classroomImage from '@assets/generated_images/Adult_education_classroom_scene_d15712e7.png';
import heroImage from '@assets/generated_images/Akkedis_Digital_hero_image_9b3d48b8.png';

const mockTemplates = [
  {
    id: 'modern-education',
    name: 'Modern Education',
    description: 'Clean, professional template for adult education schools',
    preview: campusImage,
  },
  {
    id: 'community-focused',
    name: 'Community Focused',
    description: 'Warm, engaging design highlighting student success',
    preview: classroomImage,
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Sleek template for career and technical education',
    preview: heroImage,
  },
];

export default function TemplateSelectorExample() {
  const [selected, setSelected] = useState<string>('modern-education');

  return (
    <div className="p-8">
      <TemplateSelector
        templates={mockTemplates}
        selectedTemplateId={selected}
        onSelectTemplate={(id) => {
          setSelected(id);
          console.log('Selected template:', id);
        }}
      />
    </div>
  );
}
