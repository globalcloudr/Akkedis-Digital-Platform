import ClientSiteCard from '../ClientSiteCard';
import campusImage from '@assets/generated_images/Education_campus_building_exterior_b218f45b.png';
import classroomImage from '@assets/generated_images/Adult_education_classroom_scene_d15712e7.png';

export default function ClientSiteCardExample() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto p-8">
      <ClientSiteCard
        siteName="Berkeley Adult School"
        url="berkeley-adult.edu"
        status="published"
        lastEdited="2 days ago"
        thumbnail={campusImage}
        onEdit={() => console.log('Edit Berkeley')}
        onPreview={() => console.log('Preview Berkeley')}
        onDelete={() => console.log('Delete Berkeley')}
      />
      <ClientSiteCard
        siteName="Santa Clara Adult Education"
        url="santaclara-adult.edu"
        status="published"
        lastEdited="1 week ago"
        thumbnail={classroomImage}
        onEdit={() => console.log('Edit Santa Clara')}
        onPreview={() => console.log('Preview Santa Clara')}
        onDelete={() => console.log('Delete Santa Clara')}
      />
      <ClientSiteCard
        siteName="New School Site"
        url="newschool.edu"
        status="draft"
        lastEdited="Today"
        onEdit={() => console.log('Edit New School')}
        onPreview={() => console.log('Preview New School')}
        onDelete={() => console.log('Delete New School')}
      />
    </div>
  );
}
