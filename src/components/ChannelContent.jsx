import StorybookWorld from '../worlds/StorybookWorld';
import ToonverseWorld from '../worlds/ToonverseWorld';
import AILabWorld from '../worlds/AILabWorld';
import RoboticsWorld from '../worlds/RoboticsWorld';
import FoodWorld from '../worlds/FoodWorld';
import FamilyWorld from '../worlds/FamilyWorld';
import ProjectsWorld from '../worlds/ProjectsWorld';
const worlds = { storybook: StorybookWorld, toonverse: ToonverseWorld, 'ai-lab': AILabWorld, robotics: RoboticsWorld, food: FoodWorld, family: FamilyWorld, projects: ProjectsWorld };
export default function ChannelContent({ channel, navigate }) {
  const World = worlds[channel.id] || StorybookWorld;
  return <World navigate={navigate}/>;
}
